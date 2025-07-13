"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Plus, ChevronLeft } from "lucide-react";

export const ServiceDetailsForm = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
  const [freightType, setFreightType] = useState("");
  const [businessSummary, setBusinessSummary] = useState("");
  const [serviceDescription, setServiceDescription] = useState("");
  const [serviceDetails, setServiceDetails] = useState("");
  const [serviceBenefits, setServiceBenefits] = useState("");
  const [websiteLink, setWebsiteLink] = useState("");
  const [productInfo, setProductInfo] = useState("");
  const [productLink, setProductLink] = useState("");
  const [serviceCountry, setServiceCountry] = useState("");
  const [serviceState, setServiceState] = useState("");
  const [serviceSummary, setServiceSummary] = useState("");
  const [deliveryCountry, setDeliveryCountry] = useState("");
  const [deliveryState, setDeliveryState] = useState("");
  const [deliverySummary, setDeliverySummary] = useState("");
  const [documentName, setDocumentName] = useState("");

  // Check if required fields are filled
  const isFormValid = serviceSummary.trim() !== "";

  return (
    <div className="flex flex-col w-full max-w-[860px] items-start gap-8 mx-auto py-12">
      <div className="flex flex-col w-full items-start gap-6">
        {/* Type of Freight Forwarder Business */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Type of Freight Forwarder Business
          </Label>
          <Input
            placeholder="It will print type of Finance here"
            value={freightType}
            onChange={(e) => setFreightType(e.target.value)}
            className="w-full h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg"
          />
        </div>

        {/* Summary of type of Freight Forwarder Business */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Summary of type of Freight Forwarder Business
          </Label>
          <div className="relative w-full">
            <Textarea
              placeholder="Tell us something about it.."
              value={businessSummary}
              onChange={(e) => setBusinessSummary(e.target.value)}
              className="w-full min-h-[80px] px-3 py-2 border border-[#c9c9c9] rounded-lg resize-none"
            />
            <span className="absolute bottom-2 right-2 text-xs text-gray-400">
              {businessSummary.length}/500
            </span>
          </div>
        </div>

        {/* Describe each service or product */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Describe each service or product that you choose in detail
          </Label>
        </div>

        {/* Describe this service in detail */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Describe this service in detail
          </Label>
          <div className="relative w-full">
            <Textarea
              placeholder="Tell us something about you.."
              value={serviceDescription}
              onChange={(e) => setServiceDescription(e.target.value)}
              className="w-full min-h-[80px] px-3 py-2 border border-[#c9c9c9] rounded-lg resize-none"
            />
            <span className="absolute bottom-2 right-2 text-xs text-gray-400">
              {serviceDescription.length}/500
            </span>
          </div>
        </div>

        {/* Provide details about this service offering */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Provide details about this service offering or product feature
          </Label>
          <div className="relative w-full">
            <Textarea
              placeholder="Tell us something about you.."
              value={serviceDetails}
              onChange={(e) => setServiceDetails(e.target.value)}
              className="w-full min-h-[80px] px-3 py-2 border border-[#c9c9c9] rounded-lg resize-none"
            />
            <span className="absolute bottom-2 right-2 text-xs text-gray-400">
              {serviceDetails.length}/500
            </span>
          </div>
        </div>

        {/* Explain how this service benefits */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Explain how this service benefits your customers or partners
          </Label>
          <div className="relative w-full">
            <Textarea
              placeholder="Tell us something about you.."
              value={serviceBenefits}
              onChange={(e) => setServiceBenefits(e.target.value)}
              className="w-full min-h-[80px] px-3 py-2 border border-[#c9c9c9] rounded-lg resize-none"
            />
            <span className="absolute bottom-2 right-2 text-xs text-gray-400">
              {serviceBenefits.length}/500
            </span>
          </div>
        </div>

        {/* Add Service Button */}
        <Button className="flex items-center gap-2 bg-[#4290f9] hover:bg-[#3a7de8] text-white px-4 py-2 rounded-lg">
          <Plus className="w-4 h-4" />
          Add Service
        </Button>

        {/* Add Main Business Service Website link */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Add Main Business Service Website link
          </Label>
          <div className="flex items-center gap-2 w-full">
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-l-lg border border-r-0 border-[#c9c9c9]">
              <span className="text-gray-600 text-sm">https://</span>
            </div>
            <Input
              placeholder="Add your product link"
              value={websiteLink}
              onChange={(e) => setWebsiteLink(e.target.value)}
              className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-r-lg rounded-l-none"
            />
          </div>
          <Button className="flex items-center gap-2 bg-[#4290f9] hover:bg-[#3a7de8] text-white px-4 py-2 rounded-lg mt-2">
            <Plus className="w-4 h-4" />
            Add link
          </Button>
        </div>

        {/* Add Product info */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Add Product info
          </Label>
          <div className="relative w-full">
            <Textarea
              placeholder="Tell us about this product, example : shampoo, hair style products..."
              value={productInfo}
              onChange={(e) => setProductInfo(e.target.value)}
              className="w-full min-h-[80px] px-3 py-2 border border-[#c9c9c9] rounded-lg resize-none"
            />
            <span className="absolute bottom-2 right-2 text-xs text-gray-400">
              {productInfo.length}/500
            </span>
          </div>
        </div>

        {/* Add Product link */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Add Product link
          </Label>
          <div className="flex items-center gap-2 w-full">
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-l-lg border border-r-0 border-[#c9c9c9]">
              <span className="text-gray-600 text-sm">https://</span>
            </div>
            <Input
              placeholder="Add your product link"
              value={productLink}
              onChange={(e) => setProductLink(e.target.value)}
              className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-r-lg rounded-l-none"
            />
          </div>
          <Button className="flex items-center gap-2 bg-[#4290f9] hover:bg-[#3a7de8] text-white px-4 py-2 rounded-lg mt-2">
            <Plus className="w-4 h-4" />
            Add product
          </Button>
        </div>

        {/* Our Service Locations */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Our Service Locations
          </Label>
          <div className="flex items-center gap-4 w-full">
            <Select value={serviceCountry} onValueChange={setServiceCountry}>
              <SelectTrigger className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg">
                <SelectValue placeholder="Select a country" />
              </SelectTrigger>
              <SelectContent className="bg-white rounded-lg shadow-lg">
                <SelectItem value="us">United States</SelectItem>
                <SelectItem value="ca">Canada</SelectItem>
                <SelectItem value="uk">United Kingdom</SelectItem>
              </SelectContent>
            </Select>
            <Select value={serviceState} onValueChange={setServiceState}>
              <SelectTrigger className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg">
                <SelectValue placeholder="Select a state" />
              </SelectTrigger>
              <SelectContent className="bg-white rounded-lg shadow-lg">
                <SelectItem value="ca">California</SelectItem>
                <SelectItem value="ny">New York</SelectItem>
                <SelectItem value="tx">Texas</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="flex items-center gap-2 bg-[#4290f9] hover:bg-[#3a7de8] text-white px-4 py-2 rounded-lg mt-2">
            <Plus className="w-4 h-4" />
            Add more service locations
          </Button>
        </div>

        {/* Summary of Service */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Summary of Service *
          </Label>
          <div className="relative w-full">
            <Textarea
              placeholder="Tell us about the Service..."
              value={serviceSummary}
              onChange={(e) => setServiceSummary(e.target.value)}
              className="w-full min-h-[80px] px-3 py-2 border border-[#c9c9c9] rounded-lg resize-none"
            />
            <span className="absolute bottom-2 right-2 text-xs text-gray-400">
              {serviceSummary.length}/500
            </span>
          </div>
        </div>

        {/* Our Delivery Locations */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Our Delivery Locations
          </Label>
          <div className="flex items-center gap-4 w-full">
            <Select value={deliveryCountry} onValueChange={setDeliveryCountry}>
              <SelectTrigger className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg">
                <SelectValue placeholder="Select a country" />
              </SelectTrigger>
              <SelectContent className="bg-white rounded-lg shadow-lg">
                <SelectItem value="us">United States</SelectItem>
                <SelectItem value="ca">Canada</SelectItem>
                <SelectItem value="uk">United Kingdom</SelectItem>
              </SelectContent>
            </Select>
            <Select value={deliveryState} onValueChange={setDeliveryState}>
              <SelectTrigger className="flex-1 h-11 px-3 py-2 border border-[#c9c9c9] rounded-lg">
                <SelectValue placeholder="Select a state" />
              </SelectTrigger>
              <SelectContent className="bg-white rounded-lg shadow-lg">
                <SelectItem value="ca">California</SelectItem>
                <SelectItem value="ny">New York</SelectItem>
                <SelectItem value="tx">Texas</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="flex items-center gap-2 bg-[#4290f9] hover:bg-[#3a7de8] text-white px-4 py-2 rounded-lg mt-2">
            <Plus className="w-4 h-4" />
            Add more service locations
          </Button>
        </div>

        {/* Summary of Delivery */}
        <div className="flex flex-col items-start gap-2 w-full">
          <Label className="font-medium text-black text-[13px] leading-[140%]">
            Summary of Delivery
          </Label>
          <div className="relative w-full">
            <Textarea
              placeholder="Tell us about the Service..."
              value={deliverySummary}
              onChange={(e) => setDeliverySummary(e.target.value)}
              className="w-full min-h-[80px] px-3 py-2 border border-[#c9c9c9] rounded-lg resize-none"
            />
            <span className="absolute bottom-2 right-2 text-xs text-gray-400">
              {deliverySummary.length}/500
            </span>
          </div>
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
              Submit
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};