
import { ROUTES } from "@/config/routes";

// =====================================
// AI Chat Configuration
// =====================================

export const AI_CHAT_CONFIG = Object.freeze({
  maxMessageLength: 2000,

  maxHistoryMessages: 10,

  maxHistoryMessageLength: 4000,

  maxTotalInputLength: 12000,

  requestTimeoutMs: 60000,
});

// =====================================
// Approved AI Navigation Paths
// =====================================

export const AI_ALLOWED_ROUTES =
  Object.freeze([
    ROUTES.customer.dashboard,

    ROUTES.customer.requests,

    ROUTES.customer.createRequest,

    ROUTES.customer.payments,

    ROUTES.customer.notifications,

    ROUTES.customer.profile,

    ROUTES.public.wasteCategories,

    ROUTES.public.serviceAreas,
  ]);

// =====================================
// AI Welcome Message
// =====================================

export const AI_WELCOME_MESSAGE =
  "Hello! I'm your EcoLoop AI Assistant. " +
  "I can help you with waste collection, " +
  "waste sorting, recycling, payment guidance, " +
  "and EcoLoop services. " +
  "How can I help you today?";

// =====================================
// Suggested Customer Questions
// =====================================

export const AI_SUGGESTED_QUESTIONS =
  Object.freeze([
    "How do I request a waste collection?",

    "How should I sort recyclable waste?",

    "How do I pay my collection fee?",

    "Where can I track my collection requests?",
  ]);

// =====================================
// AI Disclaimer
// =====================================

export const AI_DISCLAIMER =
  "AI-generated answers may contain mistakes. " +
  "Always verify important information.";
