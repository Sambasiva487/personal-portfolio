import { SparklesIcon, DollarSignIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const NavigationBar = () => {
  return (
    <div className="w-full h-[61px] bg-white border-b border-gray-100">
      <div className="relative w-full max-w-[1412px] h-[51px] mx-auto my-2.5">
        <header className="w-full h-12 bg-transparent">
          <div className="flex items-center justify-between gap-5 h-14">
            {/* Navigation Items */}
            <nav className="flex items-center gap-2">
              {/* FindMe Logo */}
              <div className="flex items-center gap-2 mr-4">
                <div className="text-2xl font-bold text-blue-600">FindMe</div>
              </div>

              <Button
                variant="ghost"
                className="flex items-center gap-2 h-10 px-2.5 hover:bg-gray-50"
              >
                <SparklesIcon className="w-[17px] h-[17px] text-gray-600" />
                <span className="font-normal text-black text-base">
                  Features
                </span>
              </Button>

              <Button
                variant="ghost"
                className="flex items-center gap-1 h-10 px-2.5 hover:bg-gray-50"
              >
                <div className="relative w-6 h-[22px]">
                  <div className="w-[23px] h-5 bg-gray-400 rounded" />
                </div>
                <span className="font-medium text-black">Templates</span>
              </Button>

              <Button
                variant="ghost"
                className="flex items-center gap-[5px] h-10 px-2.5 hover:bg-gray-50"
              >
                <DollarSignIcon className="w-[18px] h-[18px] text-gray-600" />
                <span className="font-medium text-black">Pricing</span>
              </Button>
            </nav>

            {/* Auth Buttons */}
            <div className="flex items-center gap-5">
              <Button variant="ghost" className="h-12 px-4 hover:bg-gray-50">
                <span className="font-medium text-black">Log in</span>
              </Button>

              <Button className="h-[43px] px-5 bg-black text-white hover:bg-gray-800 rounded-md">
                <span className="font-medium text-white">Get Started</span>
              </Button>
            </div>
          </div>
        </header>
      </div>
    </div>
  );
};