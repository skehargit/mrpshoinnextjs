"use client";

import React, { Suspense } from "react";
import { Star, Users, Gift } from "lucide-react";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";

export const dynamic = 'force-dynamic';

// Simple reusable placeholder for screenshots/images.
// Usage later: <ScreenshotBox src={yourImage} alt="VIP Club" caption="VIP Club Preview" />
interface ScreenshotBoxProps {
  src?: string | any; // Accept both string URLs and StaticImageData
  alt?: string;
  caption?: string;
}

const ScreenshotBox = ({ src, alt = "", caption }: ScreenshotBoxProps) => {
  return (
    <div className="bg-white rounded-xl border border-dashed border-gray-300 shadow-sm p-3">
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-50 flex items-center justify-center">
        {src ? (
          // eslint-disable-next-line jsx-a11y/alt-text
          <img src={typeof src === 'string' ? src : src.src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="text-gray-400 text-sm select-none">Add screenshot here</div>
        )}
      </div>
      {caption && (
        <div className="text-center text-xs text-gray-500 mt-2">{caption}</div>
      )}
    </div>
  );
};

const VipMembership = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <Suspense fallback={<div>Loading...</div>}>
        <OfferFormModalPortal />
      </Suspense>
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold mb-4">
          VIP Membership Program for High-Spending Customers
        </h1>
        <p className="text-lg text-gray-600 italic">
          "Make Your Best Customers Feel Special"
        </p>
      </div>

      {/* Description */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-gray-700">
          Build an <strong>exclusive VIP club</strong> for loyal customers. Offer{" "}
          <strong>early access deals, bonus cashback, special discounts, and
          priority services</strong> to your top spenders.
        </p>
      </div>

      {/* Sample Screen (placeholder) */}
      <div className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-6">Sample Screen</h2>
        <ScreenshotBox src="/products/social-media-growth.png" alt="VIP Club" caption="VIP Club Screen" />
      </div>

      {/* How It Works */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <Users className="mx-auto mb-4 w-10 h-10 text-blue-500" />
            <p>Identify <strong>top customers</strong> via MRP analytics.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <Gift className="mx-auto mb-4 w-10 h-10 text-green-500" />
            <p>Create custom VIP perks & rewards.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <Star className="mx-auto mb-4 w-10 h-10 text-yellow-500" />
            <p>Engage and retain them longer.</p>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Results</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-blue-50 rounded-2xl shadow-sm">
            <p className="text-xl font-bold">2.5X higher spend</p>
            <p className="text-gray-600">from VIP customers</p>
          </div>
          <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
            <p className="text-xl font-bold">70% retention rate</p>
            <p className="text-gray-600">within premium groups</p>
          </div>
          <div className="p-6 bg-yellow-50 rounded-2xl shadow-sm">
            <p className="text-xl font-bold">3X better</p>
            <p className="text-gray-600">word-of-mouth referrals</p>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={() => window.open("https://seller.mrpshop.in", "_blank", "noopener,noreferrer")}
          className="px-6 py-3 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700"
        >
          Start VIP Club Free
        </button>
        {/* <button className="px-6 py-3 bg-green-600 text-white rounded-full shadow hover:bg-green-700">
          See How It Works
        </button> */}
        <Suspense fallback={<div>Loading...</div>}>
          <RequestDemoButtonWrapper />
        </Suspense>
      </div>
    </div>
  );
};

export default VipMembership;
