"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Plus, ChevronLeft } from "lucide-react";

interface Service {
  id: number;
  name: string;
  price: string;
  type: string;
}

export const ServiceListForm = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
  const [services, setServices] = useState<Service[]>([
    { id: 1, name: "", price: "", type: "" },
    { id: 2, name: "", price: "", type: "" },
    { id: 3, name: "", price: "", type: "" },
  ]);
  const [websiteLink, setWebsiteLink] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [promotionLink, setPromotionLink] = useState("");
  const [documentName, setDocumentName] = useState("");

  // Check if at least one service has a name
  const isFormValid = services.some(service => service.name.trim() !== "");

  const addService = () => {
    setServices([...services, { id: Date.now(), name: "", price: "", type: "" }]);
  };

  const updateService = (id: number, field: keyof Service, value: string) => {
    setServices(services.map(service => 
      service.id === id ? { ...service, [field]: value } : service
    ));
  };

  return (
    <div className="flex flex-col w-full max-w-[860px] items-start gap-8 mx-auto py-12">
      <div className="flex flex-col w-full items-start gap-8">
        {/* Services Section */}
        <div className="flex flex-col items-start gap-4 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Services
          </Label>

          {services.map((service, index) => (
            <div key={service.id} className="flex items-center gap-4 w-full">
              <Input
                placeholder="Service name"
                value={service.name}
                onChange={(e) => updateService(service.id, 'name', e.target.value)}
                className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg"
              />
              <Input
                placeholder="price"
                value={service.price}
                onChange={(e) => updateService(service.id, 'price', e.target.value)}
                className="w-32 h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg"
              />
              <Select 
                value={service.type} 
                onValueChange={(value) => updateService(service.id, 'type', value)}
              >
                <SelectTrigger className="w-48 h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg">
                  <SelectValue placeholder="Select the Paid or Unpaid service" />
                </SelectTrigger>
                <SelectContent className="bg-white rounded-lg shadow-lg">
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="unpaid">Unpaid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          ))}

          <Button 
            onClick={addService}
            className="flex items-center gap-2 bg-[#4290f9] hover:bg-[#3a7de8] text-white px-4 py-2 rounded-lg"
          >
            <Plus className="w-4 h-4" />
            Add Service
          </Button>
        </div>

        {/* Website Link Section */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Add Main Service Website link (optional)
          </Label>
          <div className="flex items-center gap-2 w-full">
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-l-lg border border-r-0 border-[#c9c9c9]">
              <span className="text-gray-600 text-sm">https://</span>
            </div>
            <Input
              placeholder="Add link"
              value={websiteLink}
              onChange={(e) => setWebsiteLink(e.target.value)}
              className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-r-lg rounded-l-none"
            />
          </div>
          <Button className="flex items-center gap-2 bg-[#4290f9] hover:bg-[#3a7de8] text-white px-4 py-2 rounded-lg mt-2">
            <Plus className="w-4 h-4" />
            Add Service Website link
          </Button>
        </div>

        {/* Select Service Section */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Select Service
          </Label>
          <Select value={selectedService} onValueChange={setSelectedService}>
            <SelectTrigger className="w-full h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg">
              <SelectValue placeholder="Select Service" />
            </SelectTrigger>
            <SelectContent className="bg-white rounded-lg shadow-lg">
              {services.filter(s => s.name).map((service) => (
                <SelectItem key={service.id} value={service.name}>
                  {service.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Service Available Time */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Service Available time
          </Label>
        </div>

        {/* Meeting Link Section */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Schedule Meeting or Booking link (optional)
          </Label>
          <div className="flex items-center gap-2 w-full">
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-l-lg border border-r-0 border-[#c9c9c9]">
              <span className="text-gray-600 text-sm">https://</span>
            </div>
            <Input
              placeholder="Add Meeting or Booking link"
              value={meetingLink}
              onChange={(e) => setMeetingLink(e.target.value)}
              className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-r-lg rounded-l-none"
            />
          </div>
          <Button className="flex items-center gap-2 bg-[#4290f9] hover:bg-[#3a7de8] text-white px-4 py-2 rounded-lg mt-2">
            <Plus className="w-4 h-4" />
            Add Meeting link
          </Button>
        </div>

        {/* Promotion Link Section */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Discount or Promotion link (optional)
          </Label>
          <div className="flex items-center gap-2 w-full">
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-l-lg border border-r-0 border-[#c9c9c9]">
              <span className="text-gray-600 text-sm">https://</span>
            </div>
            <Input
              placeholder="Add Discount or Promotion link"
              value={promotionLink}
              onChange={(e) => setPromotionLink(e.target.value)}
              className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-r-lg rounded-l-none"
            />
          </div>
          <Button className="flex items-center gap-2 bg-[#4290f9] hover:bg-[#3a7de8] text-white px-4 py-2 rounded-lg mt-2">
            <Plus className="w-4 h-4" />
            Add Discount or Promotion link
          </Button>
        </div>

        {/* Document Section */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Add Document (optional)
          </Label>
          <div className="flex items-center gap-2 w-full">
            <Input
              placeholder="What would you like to save this document as?"
              value={documentName}
              onChange={(e) => setDocumentName(e.target.value)}
              className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg"
            />
            <Button variant="outline" className="bg-[#d1effe] hover:bg-[#b8e6fd] border-none px-4 py-2 rounded-lg">
              Choose from device 📁
            </Button>
          </div>
          <p className="text-xs text-gray-500">Pdf or Doc. format only</p>
          <Button className="flex items-center gap-2 bg-[#4290f9] hover:bg-[#3a7de8] text-white px-4 py-2 rounded-lg mt-2">
            <Plus className="w-4 h-4" />
            Add Document
          </Button>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between w-full mt-8">
          <Button
            onClick={onBack}
            variant="outline"
            className="w-[200px] h-11 bg-[#d1effe] rounded-lg flex items-center justify-center gap-2.5 border-none hover:bg-[#b8e6fd]"
          >
            <ChevronLeft className="w-[23px] h-[23px]" />
            <span className="font-semibold text-[16px] text-black">Back</span>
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