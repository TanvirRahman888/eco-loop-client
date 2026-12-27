
"use client";

import {
  useTransition,
} from "react";

// =====================================
// Global Error Properties
// =====================================

interface GlobalErrorProps {
  error: Error & {
    digest?: string;
  };

  reset: () => void;
}

// =====================================
// Global Application Error Boundary
// =====================================

export default function GlobalError({
  reset,
}: GlobalErrorProps) {
  const [isRetrying, startTransition] =
    useTransition();

  // ===================================
  // Retry Application
  // ===================================

  function retryApplication() {
    if (isRetrying) {
      return;
    }

    startTransition(() => {
      reset();
    });
  }

  // ===================================
  // Independent Recovery Interface
  // ===================================

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,

          backgroundColor: "#f0fdf4",

          color: "#17231b",

          fontFamily:
            "Arial, Helvetica, sans-serif",
        }}
      >
        <main
          style={{
            minHeight: "100vh",

            display: "flex",

            alignItems: "center",

            justifyContent: "center",

            padding: "24px",

            boxSizing: "border-box",
          }}
        >
          <section
            aria-labelledby="global-error-heading"
            style={{
              width: "100%",

              maxWidth: "520px",

              padding: "clamp(24px, 6vw, 48px)",

              boxSizing: "border-box",

              backgroundColor: "#ffffff",

              border: "1px solid #d9e9dc",

              borderRadius: "24px",

              textAlign: "center",

              boxShadow:
                "0 10px 35px rgba(22, 101, 52, 0.06)",
            }}
          >
            {/* EcoLoop Brand */}

            <p
              style={{
                margin: "0 0 24px",

                fontSize: "24px",

                fontWeight: 700,

                color: "#15803d",
              }}
            >
              EcoLoop
            </p>

            {/* Error Symbol */}

            <div
              aria-hidden="true"
              style={{
                width: "72px",

                height: "72px",

                display: "flex",

                alignItems: "center",

                justifyContent: "center",

                margin: "0 auto 24px",

                borderRadius: "24px",

                backgroundColor: "#dcfce7",

                color: "#166534",

                fontSize: "40px",

                fontWeight: 700,
              }}
            >
              !
            </div>

            {/* Error Information */}

            <h1
              id="global-error-heading"
              style={{
                margin: "0 0 16px",

                fontSize: "clamp(24px, 5vw, 32px)",

                lineHeight: 1.2,

                fontWeight: 700,
              }}
            >
              EcoLoop is temporarily
              unavailable
            </h1>

            <p
              style={{
                margin: "0 0 24px",

                fontSize: "15px",

                lineHeight: 1.7,

                color: "#526158",
              }}
            >
              An unexpected application
              problem occurred. You can
              try restoring the application
              or reload the page.
            </p>

            {/* Recovery Buttons */}

            <div
              style={{
                display: "flex",

                flexDirection: "column",

                gap: "12px",
              }}
            >
              <button
                type="button"
                disabled={isRetrying}
                onClick={retryApplication}
                style={{
                  minHeight: "46px",

                  padding: "12px 20px",

                  border: 0,

                  borderRadius: "12px",

                  backgroundColor: "#15803d",

                  color: "#ffffff",

                  fontSize: "14px",

                  fontWeight: 600,

                  cursor: isRetrying
                    ? "not-allowed"
                    : "pointer",

                  opacity:
                    isRetrying ? 0.7 : 1,
                }}
              >
                {isRetrying
                  ? "Restoring..."
                  : "Try Again"}
              </button>

              <button
                type="button"
                onClick={() => {
                  window.location.reload();
                }}
                style={{
                  minHeight: "46px",

                  padding: "12px 20px",

                  border: "1px solid #d9e9dc",

                  borderRadius: "12px",

                  backgroundColor: "#ffffff",

                  color: "#17231b",

                  fontSize: "14px",

                  fontWeight: 600,

                  cursor: "pointer",
                }}
              >
                Reload Page
              </button>
            </div>

            {/* Safety Notice */}

            <p
              style={{
                margin: "24px 0 0",

                fontSize: "12px",

                lineHeight: 1.7,

                color: "#637168",
              }}
            >
              If the problem occurred during
              payment or another account
              operation, verify its recorded
              outcome before repeating the
              operation.
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}
