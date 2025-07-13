"use client";

import { NavigationBar } from "@/components/NavigationBar";
import { ProgressSteps } from "@/components/ProgressSteps";
import { useRouter } from "next/navigation";

export default function ProductServicesStep2() {
  const router = useRouter();
  return (
    <div className="bg-gray-50 min-h-screen w-full">
      <div className="bg-white w-full max-w-[1440px] mx-auto relative shadow-sm px-2 sm:px-4 md:px-8">
        <NavigationBar />
        <ProgressSteps />
        <div className="bg-gray-50 py-8 sm:py-12 flex flex-col items-center px-2 sm:px-4 md:px-8">
          {/* Services Form Step 2 UI */}
          <div className="w-full max-w-md sm:max-w-2xl md:max-w-3xl flex flex-col gap-4 sm:gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-2 mb-2 w-full">
                <input className="flex-1 border rounded px-3 py-2 min-w-0" placeholder="Service name" />
                <input className="w-full sm:w-24 border rounded px-3 py-2 min-w-0" placeholder="Cost" />
                <select className="w-full sm:w-56 border rounded px-3 py-2 min-w-0">
                  <option>Choose if Service is Paid or Unpaid</option>
                  <option>Paid</option>
                  <option>Unpaid</option>
                </select>
              </div>
            ))}
            <button className="flex items-center gap-2 bg-[#4285f4] hover:bg-[#3367d6] text-white px-4 py-2 rounded-lg w-full sm:w-fit">
              + Register Service
            </button>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-sm font-medium">Add Main Service Website URL (optional)</label>
              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <input className="flex-1 border rounded px-3 py-2 min-w-0" placeholder="https:// Add URL" />
                <button className="bg-[#4285f4] hover:bg-[#3367d6] text-white px-4 py-2 rounded-lg w-full sm:w-fit">+ Attach Official Site URL</button>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-sm font-medium">Select Service</label>
              <select className="border rounded px-3 py-2 w-full">
                <option>Choose from Listed Services</option>
              </select>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-sm font-medium">Service Available time</label>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-sm font-medium">Schedule Meeting or Booking URL (optional)</label>
              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <input className="flex-1 border rounded px-3 py-2 min-w-0" placeholder="https:// Add Meeting or Booking URL" />
                <button className="bg-[#4285f4] hover:bg-[#3367d6] text-white px-4 py-2 rounded-lg w-full sm:w-fit">+ Add Meeting link</button>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-sm font-medium">Discount or Promotion URL (optional)</label>
              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <input className="flex-1 border rounded px-3 py-2 min-w-0" placeholder="https:// Add Discount or Promotion URL" />
                <button className="bg-[#4285f4] hover:bg-[#3367d6] text-white px-4 py-2 rounded-lg w-full sm:w-fit">+ Add Discount or Promotion URL</button>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-sm font-medium">Upload Supporting File (optional)</label>
              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <input className="flex-1 border rounded px-3 py-2 min-w-0" placeholder="What would you like to save this document as?" />
                <input type="file" className="border rounded px-3 py-2 bg-blue-50 w-full sm:w-auto" />
                <button className="bg-[#4285f4] hover:bg-[#3367d6] text-white px-4 py-2 rounded-lg w-full sm:w-fit">+ Add Document</button>
              </div>
              <span className="text-xs text-gray-500">Pdf or Doc. format only</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between mt-8 gap-3 sm:gap-0 w-full">
              <button onClick={() => router.push('/product-services-step-1')} className="w-full sm:w-[200px] h-11 bg-[#e8f0fe] rounded-lg flex items-center justify-center gap-2.5 border-none hover:bg-[#d2e3fc] text-black font-semibold">
                ← Back
              </button>
              <button onClick={() => router.push('/product-services-step-3')} className="w-full sm:w-[200px] h-11 bg-[#4285f4] rounded-lg hover:bg-[#3367d6] text-white font-semibold">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 