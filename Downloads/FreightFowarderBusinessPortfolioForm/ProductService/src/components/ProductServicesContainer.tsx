"use client";

import React, { useState } from "react";
import { FreightForwarderForm } from "./FreightForwarderForm";
import { ServiceListForm } from "./ServiceListForm";
import { ServiceDetailsForm } from "./ServiceDetailsForm";
import { ProgressSteps } from "./ProgressSteps";

export const ProductServicesContainer = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      component: FreightForwarderForm,
      title: "Freight Forwarder Selection"
    },
    {
      component: ServiceListForm,
      title: "Service List Management"
    },
    {
      component: ServiceDetailsForm,
      title: "Service Details & Locations"
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentComponent = steps[currentStep].component;

  return (
    <div className="bg-gray-50 py-12">
      <ProgressSteps currentStep={currentStep} />
      <CurrentComponent onNext={handleNext} onBack={handleBack} />
    </div>
  );
};