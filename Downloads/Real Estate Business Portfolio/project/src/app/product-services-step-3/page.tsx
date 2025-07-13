"use client";

import { NavigationBar } from "@/components/NavigationBar";
import { ProgressSteps } from "@/components/ProgressSteps";
import { useRouter } from "next/navigation";

export default function ProductServicesStep3() {
  const router = useRouter();
  return (
    <div className="bg-gray-50 min-h-screen w-full">
      <div className="bg-white w-full max-w-[1440px] mx-auto relative shadow-sm px-2 sm:px-4 md:px-8">
        <NavigationBar />
        <ProgressSteps />
        <div className="bg-gray-50 py-8 sm:py-12 flex flex-col items-center px-2 sm:px-4 md:px-8">
          <div className="w-full max-w-md sm:max-w-2xl md:max-w-3xl flex flex-col gap-4 sm:gap-6">
            {[
              { label: "Home Buying Assistance", placeholder: "Describe your home buying support services" },
              { label: "Rental Management Solutions", placeholder: "Detail how you manage rental properties and tenants" },
              { label: "Investment Property Services", placeholder: "Explain how you help clients invest in real estate" },
              { label: "Strategic Real Estate Advisory", placeholder: "Outline your consulting and market insight services" },
              { label: "Property Marketing & Listing Strategy", placeholder: "Share how you list and market properties effectively" },
            ].map((item, i) => (
              <div key={i}>
                <label className="text-sm font-medium">{item.label}</label>
                <textarea className="w-full border rounded px-3 py-2 mt-1" rows={3} placeholder={item.placeholder} maxLength={300} />
                <div className="text-xs text-right text-gray-400">(0/300)</div>
              </div>
            ))}
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-sm font-medium">Add Your Business Website</label>
              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <input className="flex-1 border rounded px-3 py-2 min-w-0" placeholder="https:// Enter your primary service website link" />
                <button className="bg-[#4285f4] hover:bg-[#3367d6] text-white px-4 py-2 rounded-lg w-full sm:w-fit">+ Add link</button>
              </div>
            </div>
            {[
              { label: "Core Competencies", placeholder: "Summarize your key strengths and industry focus" },
              { label: "Operational Overview", placeholder: "Briefly explain your business workflow and processes" },
              { label: "Portfolio Highlights", placeholder: "Mention a few major projects or properties" },
              { label: "Market Standing", placeholder: "Describe your current position in the industry" },
              { label: "Business Tactics", placeholder: "Explain the business approaches or methods you use...." },
            ].map((item, i) => (
              <div key={i}>
                <label className="text-sm font-medium">{item.label}</label>
                <textarea className="w-full border rounded px-3 py-2 mt-1" rows={2} placeholder={item.placeholder} maxLength={300} />
                <div className="text-xs text-right text-gray-400">(0/300)</div>
              </div>
            ))}
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-sm font-medium">Case Studies & Achievements</label>
              <textarea className="w-full border rounded px-3 py-2 mt-1" rows={2} placeholder="Describe success stories or milestone projects..." maxLength={300} />
              <div className="text-xs text-right text-gray-400">(0/300)</div>
            </div>
            <button className="flex items-center gap-2 bg-[#4285f4] hover:bg-[#3367d6] text-white px-4 py-2 rounded-lg w-full sm:w-fit mt-2">
              + Add product
            </button>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-sm font-medium">Service Regions</label>
              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <select className="border rounded px-3 py-2 w-full sm:w-auto">
                  <option>Select a country</option>
                </select>
                <select className="border rounded px-3 py-2 w-full sm:w-auto">
                  <option>Select a state</option>
                </select>
                <button className="bg-[#4285f4] hover:bg-[#3367d6] text-white px-4 py-2 rounded-lg w-full sm:w-fit">+ Add more Service Regions</button>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-sm font-medium">Overview of Services</label>
              <textarea className="w-full border rounded px-3 py-2 mt-1" rows={2} placeholder="Summarize your core services and value proposition...." maxLength={300} />
              <div className="text-xs text-right text-gray-400">(0/300)</div>
            </div>
            <div className="flex flex-col sm:flex-row justify-between mt-8 gap-3 sm:gap-0 w-full">
              <button onClick={() => router.push('/product-services-step-2')} className="w-full sm:w-[200px] h-11 bg-[#e8f0fe] rounded-lg flex items-center justify-center gap-2.5 border-none hover:bg-[#d2e3fc] text-black font-semibold">
                ← Back
              </button>
              <button className="w-full sm:w-[200px] h-11 bg-[#4285f4] rounded-lg hover:bg-[#3367d6] text-white font-semibold">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 