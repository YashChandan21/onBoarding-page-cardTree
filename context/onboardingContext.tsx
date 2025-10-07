"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";
import { OnboardingData } from "../types/onboarding";

interface OnboardingContextType {
  data: OnboardingData;
  setData: (newData: Partial<OnboardingData>) => void;
  step: number;
  nextStep: () => void;
  prevStep: () => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export const OnboardingProvider = ({ children }: { children: ReactNode }) => {
  const [step, setStep] = useState(1);
  const [data, setDataState] = useState<OnboardingData>({
  firstName: "",
  lastName: "",
  email: "",
  title: "",
  location: "",
  company: "",
  template: "",
  });

  const setData = (newData: Partial<OnboardingData>) =>
    setDataState((prev) => ({ ...prev, ...newData }));

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <OnboardingContext.Provider value={{ data, setData, step, nextStep, prevStep }}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) throw new Error("useOnboarding must be used within OnboardingProvider");
  return context;
};
