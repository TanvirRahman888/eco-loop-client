
import type { Metadata } from "next";

import {
  LoginForm,
} from "@/components/auth/login-form";

// =====================================
// Login Page Metadata
// =====================================

export const metadata: Metadata = {
  title: "Login",

  description:
    "Sign in to your EcoLoop account.",
};

// =====================================
// Login Page
// =====================================

export default function LoginPage() {
  return <LoginForm />;
}
