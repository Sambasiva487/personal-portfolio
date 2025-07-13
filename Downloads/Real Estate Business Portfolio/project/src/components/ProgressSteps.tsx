interface Step {
  number: string;
  label: string;
  isActive: boolean;
  isCompleted: boolean;
}

export const ProgressSteps = () => {
  const steps: Step[] = [
    { number: "✓", label: "Select your type", isActive: false, isCompleted: true },
    { number: "✓", label: "Personal", isActive: false, isCompleted: true },
    { number: "✓", label: "Industry", isActive: false, isCompleted: true },
    { number: "✓", label: "Team &\nPartner", isActive: false, isCompleted: true },
    { number: "5", label: "Product &\nServices", isActive: true, isCompleted: false },
    { number: "6", label: "Upload Area", isActive: false, isCompleted: false },
    {
      number: "7",
      label: "Achievements,\nCertification,\nLicense",
      isActive: false,
      isCompleted: false,
    },
    { number: "8", label: "Testimonial &\nReference", isActive: false, isCompleted: false },
    { number: "9", label: "Social Media", isActive: false, isCompleted: false },
    { number: "10", label: "Summary", isActive: false, isCompleted: false },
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
                  step.isActive || step.isCompleted
                    ? "bg-[#4285f4]" 
                    : "bg-[#e8f0fe]"
                }`}
              >
                <div
                  className={`font-bold text-lg ${
                    step.isActive || step.isCompleted ? "text-white" : "text-[#9aa0a6]"
                  }`}
                >
                  {step.number}
                </div>
              </div>

              <div
                className={`text-center font-medium text-sm ${
                  step.isActive || step.isCompleted ? "text-black" : "text-[#9aa0a6]"
                } whitespace-pre-line leading-tight`}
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