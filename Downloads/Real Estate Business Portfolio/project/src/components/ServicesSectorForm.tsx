"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export const ServicesSectorForm = () => {
  const [selectedSector, setSelectedSector] = useState("");
  const [serviceInput, setServiceInput] = useState("");
  const router = useRouter();

  const sectors = [
    "Housing Projects",
    "Corporate Offices", 
    "Manufacturing Plants",
    "Shopping Complexes",
    "Multi - use Developments",
    "Customize your sector"
  ];

  return (
    <div className="flex flex-col w-full max-w-2xl sm:max-w-3xl md:max-w-[860px] items-start gap-6 sm:gap-8 mx-auto py-8 sm:py-12 px-2 sm:px-4">
      <div className="flex flex-col w-full items-start gap-6 sm:gap-8">
        {/* Choose your sector */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label
            htmlFor="sector-select"
            className="font-medium text-black text-[13px] leading-[140%]"
          >
            Choose your sector*
          </Label>
          <Select value={selectedSector} onValueChange={setSelectedSector}>
            <SelectTrigger
              id="sector-select"
              className="h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg bg-white w-full"
            >
              <SelectValue placeholder="Select the industry specialize in" />
            </SelectTrigger>
            <SelectContent className="bg-white rounded-lg shadow-lg border border-gray-200">
              {sectors.map((sector, index) => (
                <SelectItem
                  key={`sector-${index}`}
                  value={sector}
                  className="py-2 px-3 hover:bg-gray-50"
                >
                  <span className="font-normal text-sm text-black">
                    {sector}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {/* Enter Service */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label
            htmlFor="service-input"
            className="font-medium text-black text-[13px] leading-[140%]"
          >
            Enter Service
          </Label>
          <Input
            id="service-input"
            placeholder="e.g., HVAC installation, landscaping..."
            value={serviceInput}
            onChange={(e) => setServiceInput(e.target.value)}
            className="w-full h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg"
          />
        </div>
        {/* Add more service button */}
        <Button className="flex items-center gap-2 bg-[#4285f4] hover:bg-[#3367d6] text-white px-4 py-2 rounded-lg w-full sm:w-fit">
          <Plus className="w-4 h-4" />
          Add more service
        </Button>
        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between w-full mt-8 gap-3 sm:gap-0">
          <Button
            variant="outline"
            className="w-full sm:w-[200px] h-11 bg-[#e8f0fe] rounded-lg flex items-center justify-center gap-2.5 border-none hover:bg-[#d2e3fc] text-black"
            disabled
          >
            <ChevronLeft className="w-[23px] h-[23px]" />
            <span className="font-semibold text-[16px] text-black">Back</span>
          </Button>
          <Button className="w-full sm:w-[200px] h-11 bg-[#4285f4] rounded-lg hover:bg-[#3367d6]" onClick={() => router.push('/product-services-step-2')}>
            <span className="font-semibold text-[16px] text-white">Next</span>
          </Button>
        </div>
      </div>
    </div>
  );
};