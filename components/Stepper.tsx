"use client";
import { useOnboarding } from "../context/onboardingContext";

export default function Stepper() {
  const { step } = useOnboarding();

  const steps = [
    { id: 1, label: "About" },
    { id: 2, label: "Contact info" },
    { id: 3, label: "Template + AI" },
  ];

  return (
    <div className="flex items-center justify-center gap-6 mt-6">
      {steps.map((item, index) => (
        <div key={item.id} className="flex items-center">
          {/* Step Circle and Label */}
          <div className="flex flex-col items-center">
            <div
              className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold   ${
                step === item.id
                  ? "bg-sky-500 text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {item.id}
            </div>

            <span
              className={`text-[13px] mt-1 mx-5 ${
                step === item.id ? "text-black font-medium" : "text-gray-500"
              }`}
            >
              {item.label}
            </span>
          </div>

          {/* Arrow (except last) */}
          {index < steps.length - 1 && (
            <div className="text-[#52525B] text-3xl mx-4">›</div>
          )}
        </div>
      ))}
    </div>
  );
}
