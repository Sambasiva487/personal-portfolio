import React from "react";

interface Step {
  number: string;
  label: string;
  isActive: boolean;
}

interface ProgressStepsProps {
  currentStep: number;
}

export const ProgressSteps = ({ currentStep }: ProgressStepsProps) => {
  const steps: Step[] = [
    { number: "✓", label: "Select your type", isActive: false },
    { number: "✓", label: "Personal", isActive: false },
    { number: "✓", label: "Industry", isActive: false },
    { number: "✓", label: "Team &\nPartner", isActive: false },
    { number: "5", label: "Freight\nForwarder", isActive: currentStep === 0 },
    { number: "6", label: "Service\nList", isActive: currentStep === 1 },
    { number: "7", label: "Service\nDetails", isActive: currentStep === 2 },
    { number: "8", label: "Upload Area", isActive: false },
    { number: "9", label: "Achievements,\nCertification,\nLicense", isActive: false },
    { number: "10", label: "Testimonial &\nReference", isActive: false },
    { number: "11", label: "Social Media", isActive: false },
    { number: "12", label: "Summary", isActive: false },
  ];

  return (
    <div className="bg-white py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Create Your Business Portfolio</h1>
      </div>
      <div className="flex w-full max-w-[1300px] items-start justify-center gap-2.5 mx-auto">
        {steps.map((step, index) => (
          <div key={`step-${index}`} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-4 flex-1">
              <div
                className={`flex w-[50px] h-[50px] items-center justify-center rounded-full ${
                  step.isActive 
                    ? "bg-[#1d81ec]" 
                    : step.number === "✓" 
                    ? "bg-[#1d81ec]" 
                    : "bg-[#d1effe]"
                }`}
              >
                <div
                  className={`font-bold text-2xl ${
                    step.isActive || step.number === "✓" ? "text-white" : "text-[#676767]"
                  }`}
                >
                  {step.number}
                </div>
              </div>

              <div
                className={`text-center font-medium text-base ${
                  step.isActive || step.number === "✓" ? "text-black" : "text-[#676767]"
                } whitespace-pre-line`}
              >
                {step.label}
              </div>
            </div>

            {index < steps.length - 1 && (
              <div className="flex flex-col items-start gap-2.5 py-6 flex-1">
                <div className="relative self-stretch w-full h-px bg-gray-300" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};