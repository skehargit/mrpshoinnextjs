"use client";

import { IoCheckmark } from "react-icons/io5";
import { FiMessageSquare } from "react-icons/fi";

const setupSteps = [
  {
    step: "1",
    title: "Document Submission",
    description: "GST certificate, PAN card, and business registration documents",
  },
  {
    step: "2", 
    title: "Brand Verification",
    description: "Meta verifies your business for official WhatsApp Business API access",
  },
  {
    step: "3",
    title: "Handle Setup",
    description: "We configure your branded WhatsApp handle matching your business name",
  },
  {
    step: "4",
    title: "Go Live",
    description: "Start sending professional messages with your verified business identity",
  },
];

const importantNotes = [
  "Business name must match your government documents exactly",
  "GST registration is mandatory for Indian businesses",
  "Verification typically takes 2-5 business days",
  "We handle the entire setup process for you",
];

type WhatsappPricingProps = {
  currency: string;
};

const WhatsappPricing = ({ currency }: WhatsappPricingProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-8 px-4">
      {/* Main Hero Banner */}
      <div className="w-full max-w-5xl bg-linear-to-r from-green-600 via-emerald-500 to-teal-500 rounded-2xl p-6 md:p-8 shadow-lg relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-32 h-32 border-4 border-white rounded-full"></div>
          <div className="absolute bottom-4 left-4 w-24 h-24 border-4 border-white rounded-full"></div>
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          {/* Left Content */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <FiMessageSquare className="text-white text-2xl" />
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                WhatsApp Marketing
              </h2>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white/90 mt-4">
              Custom Branded WhatsApp Handle
            </h3>
            <p className="text-green-100 mt-2">
              Your business name appears on every message you send
            </p>
            <div className="mt-4 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="text-2xl">📈</span>
              <span className="text-white font-semibold">Reach customers with 80% read rate</span>
            </div>
          </div>
          
          {/* Right Pricing */}
          <div className="bg-white rounded-xl p-5 shadow-lg min-w-[200px]">
            <p className="text-sm text-gray-600">One-time setup</p>
            <p className="text-3xl font-black text-gray-900">{currency === "INR" ? "₹4,000" : "$200"}</p>
            <p className="text-gray-500 text-sm mt-2">We handle everything</p>
          </div>
        </div>
      </div>

      {/* Free Setup Promo Banner */}
      <div className="w-full max-w-5xl mt-4 bg-linear-to-r from-amber-400 via-orange-400 to-yellow-400 rounded-xl p-4 shadow-md">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl animate-bounce">🎁</span>
            <div>
              <p className="font-black text-gray-900 text-lg">Setup Fee Waived for Automate & Dominate Plans!</p>
              <p className="text-gray-800 text-sm">Get started without any upfront cost</p>
            </div>
          </div>
          <div className="bg-white px-4 py-2 rounded-full shadow-sm">
            <span className="font-black text-orange-600">Save {currency === "INR" ? "₹4,000" : "$200"}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 max-w-5xl w-full">
        {/* Setup Process */}
        <div className="bg-linear-to-r from-green-50 to-emerald-50 rounded-2xl p-6 md:p-8 border border-green-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-500 rounded-full">
              <FiMessageSquare className="text-white text-xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">We Set Up Everything For You</h3>
          </div>
          
          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {setupSteps.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-green-100">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm mb-3">
                  {item.step}
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Per Message Pricing */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-green-100 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h4 className="font-bold text-gray-900 text-lg">Message Charges</h4>
                <p className="text-gray-600 text-sm mt-1">Standard WhatsApp Business API rates apply per message sent</p>
              </div>
              <div className="text-right">
                {currency === "INR" ? (
                  <>
                    <p className="text-3xl font-black text-gray-900">₹0.75</p>
                    <p className="text-gray-500 text-sm">per message</p>
                  </>
                ) : (
                  <>
                    <p className="text-3xl font-black text-gray-900">$0.01</p>
                    <p className="text-gray-500 text-sm">per message (approx)</p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Important Notes */}
          <div className="bg-amber-50 rounded-xl p-5 border border-amber-200">
            <h4 className="font-semibold text-amber-800 mb-3 flex items-center gap-2">
              <span className="text-lg">📋</span> Documents Required for Verification
            </h4>
            <ul className="space-y-2">
              {importantNotes.map((note, index) => (
                <li key={index} className="flex items-start gap-2 text-amber-900 text-sm">
                  <IoCheckmark className="text-amber-600 mt-0.5 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsappPricing;
