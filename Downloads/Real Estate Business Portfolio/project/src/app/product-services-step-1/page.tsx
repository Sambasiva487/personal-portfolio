"use client";

import { NavigationBar } from "@/components/NavigationBar";
import { ProgressSteps } from "@/components/ProgressSteps";
import { ServicesSectorForm } from "@/components/ServicesSectorForm";
import { useRouter } from "next/navigation";

export default function ProductServicesStep1() {
  const router = useRouter();
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white w-full max-w-[1440px] mx-auto relative shadow-sm">
        {/* Navigation Bar Section */}
        <NavigationBar />

        {/* Progress Steps Section */}
        <ProgressSteps />

        {/* Services Sector Form Section */}
        <div className="bg-gray-50 py-12">
          <ServicesSectorForm />
        </div>
      </div>
    </div>
  );
} 