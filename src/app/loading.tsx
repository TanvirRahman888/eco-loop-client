
import {
  AppLoadingScreen,
} from "@/components/shared/app-loading-screen";

// =====================================
// Root Application Loading
// =====================================

export default function Loading() {
  return (
    <AppLoadingScreen
      title="Preparing your experience..."
      description="Smart Waste Management"
    />
  );
}
