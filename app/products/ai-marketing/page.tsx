"use client";

import { useState, Suspense } from "react";
import { Bot, Image, Share2, TrendingUp, Sparkles } from "lucide-react";
import ImageComponent from "next/image";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";
import LeadGenModal from "@/components/common/Lead/LeadGenModal";
import { Toaster } from "react-hot-toast";

export const dynamic = 'force-dynamic';

const MarketingAgent = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <Suspense fallback={<div>Loading...</div>}>
        <OfferFormModalPortal />
      </Suspense>
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed top-0 left-0 h-screen w-screen bg-black/50 z-50 flex items-center justify-center"
        >
          <div onClick={(e) => e.stopPropagation()} className="h-fit w-fit">
            <LeadGenModal onClose={() => setIsModalOpen(false)} />
          </div>
          <Toaster position="top-right" reverseOrder={false} />
        </div>
      )}
      {/* Hero Section */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center mb-10">
        {/* Left: Copy */}
        <div className="max-w-xl mx-auto md:mx-0 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            AI-Powered Digital Marketing Agent for Shops
          </h1>
          <p className="text-lg text-gray-600 italic mb-4">
            "Your 24x7 Digital Growth Partner"
          </p>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            MRP Shop’s <strong>AI marketing assistant</strong> creates {""}
            <strong>
              custom posters, WhatsApp campaigns, Instagram creatives, and offer
              banners
            </strong>{" "}
            — all optimized for your shop’s growth.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
            <button onClick={() => setIsModalOpen(true)} className="px-6 py-2.5 bg-[#dd8e27] hover:bg-[#c9791d] text-white rounded-lg font-semibold transition">
              Try AI Agent Free
            </button>
            <button onClick={() => setIsModalOpen(true)} className="px-6 py-2.5 border border-[#dd8e27] text-[#dd8e27] rounded-lg font-semibold hover:bg-[#fff4e6] transition">
              Get Your First Poster Now
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("how-it-works");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              className="px-6 py-2.5 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              See How It Works
            </button>
          </div>
        </div>
        {/* Right: Visual */}
        <div className="order-first md:order-0 relative w-full h-64 md:h-80">
          <ImageComponent
            src="/products/ai.jpeg"
            alt="AI Marketing Agent"
            fill
            className="object-contain"
            loading="lazy"
          />
        </div>
      </div>

      {/* How It Works */}
      <div id="how-it-works" className="mt-14">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center text-center">
            <Sparkles className="h-8 w-8 text-[#dd8e27] mb-3" />
            <h3 className="font-semibold text-lg">1. Create an Offer</h3>
            <p className="text-gray-600 text-sm mt-2">
              Enter your shop offer → AI instantly generates ready-to-use creatives.
            </p>
          </div>
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center text-center">
            <Share2 className="h-8 w-8 text-[#dd8e27] mb-3" />
            <h3 className="font-semibold text-lg">2. Share Everywhere</h3>
            <p className="text-gray-600 text-sm mt-2">
              Post directly on WhatsApp, Instagram, and Facebook in one click.
            </p>
          </div>
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center text-center">
            <Bot className="h-8 w-8 text-[#dd8e27] mb-3" />
            <h3 className="font-semibold text-lg">3. Track Results</h3>
            <p className="text-gray-600 text-sm mt-2">
              Dashboard shows engagement, clicks, and conversions in real-time.
            </p>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
          Results You Can Expect
        </h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center">
            <TrendingUp className="h-8 w-8 text-[#dd8e27] mb-3" />
            <p className="font-semibold text-lg">2.8X More</p>
            <p className="text-gray-600 text-sm mt-1">Customer engagement.</p>
          </div>
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center">
            <Image className="h-8 w-8 text-[#dd8e27] mb-3" />
            <p className="font-semibold text-lg">45% Higher</p>
            <p className="text-gray-600 text-sm mt-1">
              Conversions on seasonal offers.
            </p>
          </div>
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center">
            <Bot className="h-8 w-8 text-[#dd8e27] mb-3" />
            <p className="font-semibold text-lg">₹20,000 Saved</p>
            <p className="text-gray-600 text-sm mt-1">
              Per month on design & marketing costs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketingAgent;
