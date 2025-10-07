import type { Metadata } from "next";
import "./globals.css";
import { OnboardingProvider } from "../context/onboardingContext";

export const metadata: Metadata = {
  title: "Onboarding Flow",
  description: "Multi-step onboarding flow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-white h-screen">
      <body>
        <OnboardingProvider>{children}</OnboardingProvider>
      </body>
    </html>
  );
}
