"use client";

import React, { useState, Suspense } from "react";
import { MessageCircle, Zap, Users, ThumbsUp } from "lucide-react";
import Image from "next/image";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";
import LeadGenModal from "@/components/common/Lead/LeadGenModal";
import { Toaster } from "react-hot-toast";

export const dynamic = 'force-dynamic';

// Reusable box for showing a screenshot/image.
// Usage:
//   <ScreenshotBox src={imgUrlOrImport} alt="WhatsApp Chat" caption="WhatsApp Web" blur />
// If `src` is not provided, it renders an empty placeholder so you can add later.
interface ScreenshotBoxProps {
  src?: string;
  alt?: string;
  caption?: string;
  blur?: boolean;
}

const ScreenshotBox = ({ src, alt = "", caption, blur = false }: ScreenshotBoxProps) => {
  return (
    <div className="bg-white rounded-xl border border-dashed border-gray-300 shadow-sm p-3">
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-50 flex items-center justify-center relative">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            className={`object-cover ${blur ? "blur-sm" : ""}`}
            loading="lazy"
          />
        ) : (
          <div className="text-gray-400 text-sm select-none">
            Add screenshot here
          </div>
        )}
      </div>
      {caption && (
        <div className="text-center text-xs text-gray-500 mt-2">{caption}</div>
      )}
    </div>
  );
};

const ChatCustomers = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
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
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold mb-4">
          Real-Time Chat Platform for Shops & Restaurants
        </h1>
        <p className="text-lg text-gray-600 italic">
          "Talk. Convert. Retain."
        </p>
      </div>

      {/* Description */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-gray-700">
          Manage <strong>customer chats, cashback queries, bookings, and complaints</strong> from one dashboard.  
          MRP Shop lets you chat directly via <strong>verified WhatsApp</strong> or web-based support.
        </p>
      </div>

      {/* Sample Screens (placeholders) */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Sample Screens</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <ScreenshotBox src="/products/Gemini_Generated_Image_uhu5bsuhu5bsuhu5.png" alt="Desktop Chat Title" caption="Desktop - Chat Title" />
          <ScreenshotBox src="/products/Gemini_Generated_Image_qlavukqlavukqlav.png" alt="Mobile WhatsApp Web" caption="Mobile - WhatsApp Web Chat" />
        </div>
      </div>

      {/* How It Works */}
      <div id="how-it-works" className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <MessageCircle className="mx-auto mb-4 w-10 h-10 text-blue-500" />
            <p>Customer messages on WhatsApp or website.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <Zap className="mx-auto mb-4 w-10 h-10 text-green-500" />
            <p>You reply instantly from MRP dashboard.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <Users className="mx-auto mb-4 w-10 h-10 text-orange-500" />
            <p>Build personal connections, increase conversions.</p>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Results</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-blue-50 rounded-2xl shadow-sm">
            <p className="text-xl font-bold">38% faster</p>
            <p className="text-gray-600">response times</p>
          </div>
          <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
            <p className="text-xl font-bold">2X more</p>
            <p className="text-gray-600">closed deals</p>
          </div>
          <div className="p-6 bg-yellow-50 rounded-2xl shadow-sm">
            <p className="text-xl font-bold">Higher</p>
            <p className="text-gray-600">customer satisfaction scores</p>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        <button onClick={() => setIsModalOpen(true)} className="px-6 py-3 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700">
          Start Chat Free
        </button>
        {/* <button
          onClick={() => {
            const el = document.getElementById("how-it-works");
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }}
          className="px-6 py-3 bg-green-600 text-white rounded-full shadow hover:bg-green-700"
        >
          See Live Demo
        </button> */}
        <Suspense fallback={<div>Loading...</div>}>
          <RequestDemoButtonWrapper />
        </Suspense>
      </div>
    </div>
  );
};

export default ChatCustomers;
