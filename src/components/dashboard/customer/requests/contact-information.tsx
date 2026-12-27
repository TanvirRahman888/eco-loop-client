import {
  UserRound,
  Phone,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// =====================================
// Contact Information Props
// =====================================

interface ContactInformationProps {
  name: string;

  email: string;

  phone: string;

  error?: string;

  disabled?: boolean;

  onPhoneChange: (
    value: string
  ) => void;
}

// =====================================
// Contact Information
// =====================================

export function ContactInformation({
  name,
  email,
  phone,
  error,
  disabled = false,
  onPhoneChange,
}: ContactInformationProps) {
  return (
    <section
      aria-labelledby="contact-information-heading"
      className="space-y-6 rounded-2xl border bg-card p-5 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <UserRound
            className="size-5"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-1">
          <h2
            id="contact-information-heading"
            className="text-lg font-bold"
          >
            Contact information
          </h2>

          <p className="text-sm text-muted-foreground">
            Provide a phone number for
            collection coordination.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="customer-name">
            Customer name
          </Label>

          <Input
            id="customer-name"
            value={name}
            readOnly
            className="bg-muted/40"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="customer-email">
            Email address
          </Label>

          <Input
            id="customer-email"
            value={email}
            readOnly
            className="bg-muted/40"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-phone">
          Contact phone *
        </Label>

        <div className="relative">
          <Phone
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />

          <Input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            maxLength={14}
            disabled={disabled}
            required
            placeholder="01XXXXXXXXX"
            aria-invalid={Boolean(error)}
            aria-describedby={
              error
                ? "contact-phone-error"
                : "contact-phone-help"
            }
            onChange={(event) =>
              onPhoneChange(
                event.target.value
              )
            }
            className="pl-10"
          />
        </div>

        {error ? (
          <p
            id="contact-phone-error"
            className="text-xs text-destructive"
          >
            {error}
          </p>
        ) : (
          <p
            id="contact-phone-help"
            className="text-xs text-muted-foreground"
          >
            Use a valid Bangladesh mobile
            number, such as 017XXXXXXXX.
          </p>
        )}
      </div>
    </section>
  );
}