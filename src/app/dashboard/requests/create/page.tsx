import type { Metadata } from "next";

import {
  CreateRequestForm,
} from "@/components/dashboard/customer/requests/create-request-form";

// =====================================
// Page Metadata
// =====================================

export const metadata: Metadata = {
  title: "New Collection Request",

  description:
    "Submit a new waste collection request through your EcoLoop customer account.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Create Collection Request Page
// =====================================

export default function CreateCollectionRequestPage() {
  return <CreateRequestForm />;
}