"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ChevronLeft } from "lucide-react";

export const FreightForwarderForm = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
  const [selectedFreight, setSelectedFreight] = useState("Select your Freight from below");
  const [selectedServices, setSelectedServices] = useState("Select your service below");

  const isFormValid = selectedFreight !== "Select your Freight from below" && 
                     selectedServices !== "Select your service below";

  const freightTypes = [
    "Inland Freight",
    "Air Freight", 
    "Sea Freight"
  ];

  const services = [
    "Land Transport: Vehicles, Trains, and Rail Logistics",
    "Air Transport: Airplanes, Helicopters, and Aerial Cargo",
    "Sea Transport: Ships, Vessels, and Maritime Logistics",
    "Customs & Compliance: Clearance, Brokerage, Mail Tracking",
    "Warehousing & Distribution Solutions",
    "Global Operations Coverage (Americas, Europe, Asia, Australia, etc.)",
    "Global Operations Coverage (Americas, Europe, Asia, Australia, etc.)",
    "Add Custom Services"
  ];

  return (
    <div className="flex flex-col w-full max-w-[860px] items-start gap-8 mx-auto py-12">
      <div className="flex flex-col w-full items-start gap-8">
        {/* Freight Type Selection */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label
            htmlFor="freight-type"
            className="font-medium text-black text-[13px] leading-[140%]"
          >
            Your Freight Forwarder Business type*
          </Label>

          <Select value={selectedFreight} onValueChange={setSelectedFreight}>
            <SelectTrigger
              id="freight-type"
              className="h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg bg-white"
            >
              <SelectValue placeholder="Select your Freight from below" />
            </SelectTrigger>
            <SelectContent className="bg-white rounded-lg shadow-lg border border-gray-200">
              {freightTypes.map((type, index) => (
                <SelectItem
                  key={`freight-type-${index}`}
                  value={type}
                  className="py-2 px-3 hover:bg-gray-50"
                >
                  <span className="font-normal text-sm text-black">
                    {type}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Services Selection */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label
            htmlFor="services"
            className="font-medium text-black text-[13px] leading-[140%]"
          >
            Services*
          </Label>

          <Select value={selectedServices} onValueChange={setSelectedServices}>
            <SelectTrigger
              id="services"
              className="h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg bg-white"
            >
              <SelectValue placeholder="Select your service below" />
            </SelectTrigger>
            <SelectContent className="bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto">
              {services.map((service, index) => (
                <SelectItem
                  key={`service-${index}`}
                  value={service}
                  className="py-2 px-3 hover:bg-gray-50"
                >
                  <span className="font-normal text-sm text-black">
                    {service}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between w-full mt-8">
          <Button
            onClick={onBack}
            disabled={true}
            variant="outline"
            className="w-[200px] h-11 bg-gray-100 rounded-lg flex items-center justify-center gap-2.5 border-none cursor-not-allowed"
          >
            <ChevronLeft className="w-[23px] h-[23px]" />
            <span className="font-semibold text-[16px] text-gray-400">
              Back
            </span>
          </Button>

          <Button 
            onClick={onNext}
            disabled={!isFormValid}
            className={`w-[200px] h-11 rounded-lg ${
              isFormValid 
                ? "bg-[#4290f9] hover:bg-[#3a7de8]" 
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            <span className={`font-semibold text-[16px] ${
              isFormValid ? "text-white" : "text-gray-500"
            }`}>
              Next
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};