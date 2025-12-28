"use client";

import { Suspense } from "react";
import { ShoppingBag, Gift, Globe } from "lucide-react";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";

export const dynamic = 'force-dynamic';

const OnlineStore = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <Suspense fallback={<div>Loading...</div>}>
        <OfferFormModalPortal />
      </Suspense>
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold mb-4">
          Create Your Own Online Store in Minutes
        </h1>
        <p className="text-lg text-gray-600 italic">
          "Go Digital. Sell Everywhere."
        </p>
      </div>

      {/* Description */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-gray-700">
          Launch a <strong>professional website</strong> with built-in{" "}
          <strong>loyalty programs, WhatsApp promotions, and cashback
          features</strong>. Perfect for{" "}
          <strong>restaurants, salons, grocery shops, and D2C brands</strong>.
        </p>
      </div>

      {/* How It Works */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <Globe className="mx-auto mb-4 w-10 h-10 text-blue-500" />
            <p>Choose template → customize store.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <Gift className="mx-auto mb-4 w-10 h-10 text-green-500" />
            <p>Integrate cashback, loyalty, and WhatsApp.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <ShoppingBag className="mx-auto mb-4 w-10 h-10 text-orange-500" />
            <p>Start selling online instantly.</p>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Results</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-blue-50 rounded-2xl shadow-sm">
            <p className="text-xl font-bold">4X higher</p>
            <p className="text-gray-600">online inquiries</p>
          </div>
          <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
            <p className="text-xl font-bold">60% faster</p>
            <p className="text-gray-600">conversions vs offline</p>
          </div>
          <div className="p-6 bg-yellow-50 rounded-2xl shadow-sm">
            <p className="text-xl font-bold">₹50,000+</p>
            <p className="text-gray-600">average monthly revenue</p>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        {/* <button className="px-6 py-3 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700">
          Create Free Store Now
        </button>
        <button className="px-6 py-3 bg-green-600 text-white rounded-full shadow hover:bg-green-700">
          See Templates
        </button> */}
        <Suspense fallback={<div>Loading...</div>}>
          <RequestDemoButtonWrapper />
        </Suspense>
      </div>
    </div>
  );
};

export default OnlineStore;
