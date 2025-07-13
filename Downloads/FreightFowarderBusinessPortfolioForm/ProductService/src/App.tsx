import React from "react";
import { NavigationBar } from "./components/NavigationBar";
import { ProductServicesContainer } from "./components/ProductServicesContainer";

function App() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white w-full max-w-[1440px] mx-auto relative shadow-sm">
        {/* Navigation Bar Section */}
        <NavigationBar />

        {/* Freight Forwarder Form Section */}
        <ProductServicesContainer />
      </div>
    </div>
  );
}

export default App;