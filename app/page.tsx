"use client";
import StepAbout from "../components/StepAbout";
import StepContact from "../components/StepContact";
import StepTemplate from "../components/StepTemplate";
import Stepper from "../components/Stepper";
import { useOnboarding } from "../context/onboardingContext";

export default function Page() {
  const { step } = useOnboarding();

  return (
    <div className="w-full bg-white  ">

      {step === 1 && <StepAbout />}
      {step === 2 && <StepContact />}
      {step === 3 && <StepTemplate />}
    </div>
  );
}
