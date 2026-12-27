
export const AUTH_EVENTS = Object.freeze({
  unauthorized:
    "ecoloop:authentication-unauthorized",
});

// =====================================
// Notify Unauthorized Authentication
// =====================================

export function notifyUnauthorized():
  void {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(
    new Event(
      AUTH_EVENTS.unauthorized
    )
  );
}
