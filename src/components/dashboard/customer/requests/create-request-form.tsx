"use client";

import { useRef, useState, type FormEvent } from "react";

import Link from "next/link";

import { ArrowLeft, CircleAlert, CircleCheck, RefreshCw } from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { ErrorState } from "@/components/shared/error-state";

import { EmptyState } from "@/components/shared/empty-state";

import { ContactInformation } from "@/components/dashboard/customer/requests/contact-information";

import { WasteItemsSection } from "@/components/dashboard/customer/requests/waste-items-section";

import { PickupInformation } from "@/components/dashboard/customer/requests/pickup-information";

import { CollectionEstimate } from "@/components/dashboard/customer/requests/collection-estimate";

import { CreateRequestSkeleton } from "@/components/dashboard/customer/requests/create-request-skeleton";

import {
  useWasteCategories,
  useServiceAreas,
} from "@/hooks/queries/use-resources";

import { useCustomerCollectionRequestMutations } from "@/hooks/mutations/use-collection-request-mutations";

import { useAuth } from "@/hooks/use-auth";

import { COLLECTION_LIMITS } from "@/lib/collection/collection-constants";

import {
  createInitialCollectionForm,
  createEmptyWasteItem,
  createCollectionPayload,
  mapCollectionIssues,
  type WasteItemFormValue,
  type PickupFormValue,
  type CollectionFormErrors,
} from "@/lib/collection/collection-form";

import { calculateCollectionEstimate } from "@/lib/collection/collection-estimate";

import { createCollectionRequestSchema } from "@/lib/validations/collection-request.validation";

import { getApiErrorMessage } from "@/lib/api/error-message";

import type { ProtectedQueryScope } from "@/lib/query/query-keys";

import type { CurrentUser } from "@/types/auth";

import type {
  CollectionRequest,
  CreateCollectionRequestInput,
} from "@/types/collection-request";

import { formatCurrency } from "@/lib/formatters";

import { ROUTES } from "@/config/routes";

// =====================================
// Form Resource Queries
// =====================================

const RESOURCE_QUERY = {
  page: 1,

  limit: 100,

  sortBy: "name",

  sortOrder: "asc",
} as const;

// =====================================
// Authenticated Form Props
// =====================================

interface AuthenticatedFormProps {
  scope: ProtectedQueryScope;

  user: CurrentUser;
}

// =====================================
// Authenticated Create Request Form
// =====================================

function AuthenticatedCreateRequestForm({
  scope,
  user,
}: AuthenticatedFormProps) {
  const [form, setForm] = useState(createInitialCollectionForm);

  const [errors, setErrors] = useState<CollectionFormErrors>({});

  const [submissionError, setSubmissionError] = useState("");

  const [createdRequest, setCreatedRequest] =
    useState<CollectionRequest | null>(null);

  const submissionLock = useRef(false);

  const nextItemKey = useRef(1);

  // ===================================
  // Public Resource Queries
  // ===================================

  const categoriesQuery = useWasteCategories(RESOURCE_QUERY);

  const areasQuery = useServiceAreas(RESOURCE_QUERY);

  // ===================================
  // Protected Mutation
  // ===================================

  const { create } = useCustomerCollectionRequestMutations(scope);

  // ===================================
  // Active Resource Data
  // ===================================

  const categories = (categoriesQuery.data?.items ?? []).filter(
    (category) => category.isActive,
  );

  const areas = (areasQuery.data?.items ?? []).filter((area) => area.isActive);

  const estimate = calculateCollectionEstimate(form.items, categories);

  // ===================================
  // Form State Updates
  // ===================================

  function clearValidation() {
    setErrors({});

    setSubmissionError("");
  }

  function updatePhone(value: string) {
    setForm((previous) => ({
      ...previous,

      contactPhone: value,
    }));

    clearValidation();
  }

  function updatePickup(changes: Partial<PickupFormValue>) {
    setForm((previous) => ({
      ...previous,

      pickup: {
        ...previous.pickup,

        ...changes,
      },
    }));

    clearValidation();
  }

  function updateItem(
    key: string,

    changes: Partial<Omit<WasteItemFormValue, "key">>,
  ) {
    setForm((previous) => ({
      ...previous,

      items: previous.items.map((item) =>
        item.key === key
          ? {
              ...item,
              ...changes,
            }
          : item,
      ),
    }));

    clearValidation();
  }

  function addItem() {
    const maximumItems = Math.min(
      COLLECTION_LIMITS.maxItems,
      categories.length,
    );

    if (form.items.length >= maximumItems) {
      return;
    }

    const item = createEmptyWasteItem(`item-${nextItemKey.current++}`);

    setForm((previous) => {
      if (previous.items.length >= maximumItems) {
        return previous;
      }

      return {
        ...previous,

        items: [...previous.items, item],
      };
    });

    clearValidation();
  }

  function removeItem(key: string) {
    setForm((previous) => {
      if (previous.items.length <= COLLECTION_LIMITS.minItems) {
        return previous;
      }

      return {
        ...previous,

        items: previous.items.filter((item) => item.key !== key),
      };
    });

    clearValidation();
  }

  // ===================================
  // Retry Resource Queries
  // ===================================

  function retryResources() {
    void Promise.all([categoriesQuery.refetch(), areasQuery.refetch()]);
  }

  // ===================================
  // Submit Collection Request
  // ===================================

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submissionLock.current || create.isPending || createdRequest) {
      return;
    }

    setErrors({});

    setSubmissionError("");

    if (categoriesQuery.isError || areasQuery.isError) {
      setSubmissionError("Refresh the collection resources before submitting.");

      return;
    }

    const result = createCollectionRequestSchema.safeParse(
      createCollectionPayload(form),
    );

    // ===============================
    // Input Validation
    // ===============================

    if (!result.success) {
      setErrors(mapCollectionIssues(result.error.issues));

      toast.error("Please correct the highlighted form fields.");

      return;
    }

    // ===============================
    // Resource Availability Check
    // ===============================

    const resourceErrors: CollectionFormErrors = {};

    const categoryIds = new Set(categories.map((category) => category._id));

    for (const [index, item] of result.data.items.entries()) {
      if (!categoryIds.has(item.categoryId)) {
        resourceErrors[`items.${index}.categoryId`] =
          "This waste category is no longer available.";
      }
    }

    if (!areas.some((area) => area._id === result.data.pickup.areaId)) {
      resourceErrors["pickup.areaId"] = "Select an available service area.";
    }

    if (Object.keys(resourceErrors).length > 0) {
      setErrors(resourceErrors);

      return;
    }

    // ===============================
    // Real API Submission
    // ===============================

    const payload: CreateCollectionRequestInput = result.data;

    submissionLock.current = true;

    try {
      const request = await create.mutateAsync(payload);

      setCreatedRequest(request);

      toast.success("Collection request submitted successfully.");
    } catch (error) {
      const message = getApiErrorMessage(error);

      setSubmissionError(message);

      toast.error(message);
    } finally {
      submissionLock.current = false;
    }
  }

  // ===================================
  // Successful Submission
  // ===================================

  if (createdRequest) {
    return (
      <section className="mx-auto max-w-2xl space-y-6 rounded-2xl border bg-card p-6 text-center sm:p-10">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-success-muted text-success">
          <CircleCheck className="size-10" aria-hidden="true" />
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl font-bold tracking-tight">
            Collection request submitted
          </h1>

          <p className="text-sm leading-relaxed text-muted-foreground">
            Your request has been submitted for review. You can follow its
            progress through your dashboard.
          </p>
        </div>

        <div className="space-y-4 rounded-xl border bg-muted/30 p-5">
          <div>
            <p className="text-xs text-muted-foreground">Request number</p>

            <p className="mt-1 wrap-break-word text-lg font-bold">
              {createdRequest.requestNumber}
            </p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground">
              Confirmed request estimate
            </p>

            <p className="mt-1 text-2xl font-bold text-primary">
              {formatCurrency(createdRequest.pricing.estimatedFee)}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <Button asChild className="w-full">
            <Link href={ROUTES.customer.requestDetail(createdRequest._id)}>
              View Collection Request
            </Link>
          </Button>

          <div className="grid gap-3 sm:grid-cols-2">
            <Button asChild variant="outline">
              <Link href={ROUTES.customer.requests}>View My Requests</Link>
            </Button>

            <Button asChild variant="outline">
              <Link href={ROUTES.customer.dashboard}>Return to Dashboard</Link>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  // ===================================
  // Resource Loading
  // ===================================

  if (
    (!categoriesQuery.data && categoriesQuery.isPending) ||
    (!areasQuery.data && areasQuery.isPending)
  ) {
    if (
      categoriesQuery.fetchStatus === "paused" ||
      areasQuery.fetchStatus === "paused"
    ) {
      return (
        <ErrorState
          title="Waiting for connection"
          description="The collection form requires an active connection."
          action={
            <Button type="button" onClick={retryResources}>
              Try Again
            </Button>
          }
        />
      );
    }

    return <CreateRequestSkeleton />;
  }

  // ===================================
  // Initial Resource Error
  // ===================================

  if (
    (!categoriesQuery.data && categoriesQuery.isError) ||
    (!areasQuery.data && areasQuery.isError)
  ) {
    return (
      <ErrorState
        title="Unable to load collection resources"
        description="Waste categories or service areas could not be loaded."
        action={
          <Button type="button" onClick={retryResources}>
            <RefreshCw className="size-4" />
            Try Again
          </Button>
        }
      />
    );
  }

  // ===================================
  // No Collection Resources
  // ===================================

  if (categories.length === 0 || areas.length === 0) {
    return (
      <EmptyState
        title="Collection currently unavailable"
        description="Active waste categories and service areas are required before submitting a request."
        action={
          <Button asChild variant="outline">
            <Link href={ROUTES.customer.dashboard}>Return to Dashboard</Link>
          </Button>
        }
      />
    );
  }

  const resourceRefreshFailed = categoriesQuery.isError || areasQuery.isError;

  const resourceListTruncated =
    (categoriesQuery.data?.pagination.totalPages ?? 0) > 1 ||
    (areasQuery.data?.pagination.totalPages ?? 0) > 1;

  // ===================================
  // Collection Request Form
  // ===================================

  return (
    <div className="min-w-0 space-y-6">
      {/* Page Heading */}

      <div className="space-y-4">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href={ROUTES.customer.dashboard}>
            <ArrowLeft className="size-4" />
            Back to Dashboard
          </Link>
        </Button>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            New Collection Request
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Provide your waste information, estimated quantities, and preferred
            pickup details.
          </p>
        </div>
      </div>

      {/* Resource Refresh Warning */}

      {resourceRefreshFailed && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-warning-muted p-4"
        >
          <p className="text-sm">
            Unable to refresh collection resources. Refresh before submitting
            your request.
          </p>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={retryResources}
          >
            Retry
          </Button>
        </div>
      )}

      {resourceListTruncated && (
        <p
          role="status"
          className="rounded-xl border bg-muted/30 p-4 text-sm text-muted-foreground"
        >
          The first 100 entries of each resource list are currently available in
          this form.
        </p>
      )}

      {/* Form */}

      <form
        noValidate
        onSubmit={handleSubmit}
        className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]"
      >
        <div className="min-w-0 space-y-5">
          {/* Contact */}

          <ContactInformation
            name={user.name}
            email={user.email}
            phone={form.contactPhone}
            error={errors.contactPhone}
            disabled={create.isPending}
            onPhoneChange={updatePhone}
          />

          {/* Waste Items */}

          <WasteItemsSection
            items={form.items}
            categories={categories}
            errors={errors}
            disabled={create.isPending}
            onAdd={addItem}
            onRemove={removeItem}
            onUpdate={updateItem}
          />

          {/* Pickup Information */}

          <PickupInformation
            pickup={form.pickup}
            areas={areas}
            errors={errors}
            disabled={create.isPending}
            onChange={updatePickup}
          />

          {/* Validation Summary */}

          {Object.keys(errors).length > 0 && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-danger-muted p-4"
            >
              <CircleAlert className="size-5 shrink-0 text-destructive" />

              <div className="space-y-2">
                <p className="text-sm font-semibold">Review your information</p>

                <ul className="list-disc space-y-1 pl-4 text-xs">
                  {Object.entries(errors).map(([path, message]) => (
                    <li key={path}>{message}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Submission Error */}

          {submissionError && (
            <div
              role="alert"
              className="space-y-2 rounded-xl border border-destructive/20 bg-danger-muted p-4"
            >
              <p className="text-sm font-semibold text-destructive">
                Request submission unsuccessful
              </p>

              <p className="text-sm">{submissionError}</p>

              <p className="text-xs text-muted-foreground">
                If the connection was interrupted, check your dashboard for an
                existing request before trying again.
              </p>
            </div>
          )}
        </div>

        {/* Estimated Fee And Submit */}

        <CollectionEstimate
          estimate={estimate}
          isSubmitting={create.isPending}
          disabled={
            resourceRefreshFailed ||
            categoriesQuery.isFetching ||
            areasQuery.isFetching
          }
        />
      </form>
    </div>
  );
}

// =====================================
// Protected Create Request Form
// =====================================

export function CreateRequestForm() {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  if (isLoading) {
    return <CreateRequestSkeleton />;
  }

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== "customer" ||
    scope.role !== "customer" ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Customer account required"
        description="Sign in with a verified customer account to create a collection request."
      />
    );
  }

  return (
    <AuthenticatedCreateRequestForm
      key={scope.userId}
      scope={scope}
      user={user}
    />
  );
}
