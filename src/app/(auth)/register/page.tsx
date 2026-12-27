
import type { Metadata } from "next";

import {
  RegisterForm,
} from "@/components/auth/register-form";

// =====================================
// Registration Page Metadata
// =====================================

export const metadata: Metadata = {
  title: "Register",

  description:
    "Create your EcoLoop account and join the movement for a cleaner tomorrow.",
};

// =====================================
// Registration Page
// =====================================

export default function RegisterPage() {
  return <RegisterForm />;
}
