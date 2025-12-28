"use client";

import { useState, Suspense } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ShieldCheck,
  Sparkles,
  Rocket,
  Megaphone,
  UsersRound,
  MessageSquareText,
} from "lucide-react";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";
import LeadGenModal from "@/components/common/Lead/LeadGenModal";
import { Toaster } from "react-hot-toast";
import ReadyToJoin from "@/components/ReadyToJoin";

export const dynamic = 'force-dynamic';
const WpPromotion = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Suspense fallback={<div>Loading...</div>}>
        <OfferFormModalPortal />
      </Suspense>
      {isModalOpen && (
        <div
          onClick={() => {
            setIsModalOpen(false);
          }}
          className="fixed top-0 left-0 h-screen w-screen bg-black/50 z-50 flex items-center justify-center"
        >
          <div
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="h-fit w-fit"
          >
            <LeadGenModal
              onClose={() => {
                setIsModalOpen(false);
              }}
            />
          </div>
          <Toaster position="top-right" reverseOrder={false} />
        </div>
      )}
      {/* Hero Section */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-5">
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Verified Branded WhatsApp Marketing for Businesses
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="text-base md:text-lg text-gray-700 italic">
            "Your Shop. Your Name. Your Verified WhatsApp."
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="text-base md:text-lg text-gray-700">
            Use a <strong>verified WhatsApp Business API</strong> account with
            your <strong>brand name and green tick</strong>. Send{" "}
            <strong>offers, cashback updates, discount alerts,</strong> and{" "}
            <strong>loyalty notifications</strong> from a trusted, branded
            channel. Build instant credibility with your customers.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="flex flex-wrap gap-3">
            <Suspense fallback={<div>Loading...</div>}>
              <RequestDemoButtonWrapper />
            </Suspense>
          </motion.div>
        </motion.div>
        {/* Hero Visual Box */}
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="h-[280px] sm:h-[360px] md:h-[420px] lg:h-[480px] w-full rounded-xl flex items-center justify-center relative">
          <Image
            src="/products/whatsapp-business-platform.webp"
            alt="Verified WhatsApp Business API for marketing - Send promotional messages and offers with branded WhatsApp handle"
            fill
            className="object-contain rounded-xl"
          />
        </motion.div>
      </div>

      {/* How It Works */}
      <div className="mt-16 md:mt-20">
        <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="bg-white h-[220px] rounded-xl border shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck className="text-[#dd8e27] h-6 w-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">
                  Verified API Setup
                </h3>
                <p className="text-gray-600 text-sm">
                  Get your <strong>WhatsApp Business API</strong> setup via{" "}
                  <strong>MRP Shop</strong>.
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500">Green Tick Approval</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white h-[220px] rounded-xl border shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <Megaphone className="text-[#dd8e27] h-6 w-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Send Branded Offers</h3>
                <p className="text-gray-600 text-sm">
                  Share cashback, discounts, and loyalty updates directly from
                  your store.
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500">Promos & Campaigns</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white h-[220px] rounded-xl border shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <UsersRound className="text-[#dd8e27] h-6 w-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Build Trust & Sales</h3>
                <p className="text-gray-600 text-sm">
                  Improve conversion rates and strengthen customer confidence
                  with verified messages.
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500">Better ROI Guaranteed</div>
          </motion.div>
        </div>
      </div>

      {/* Results Section */}
      <div className="mt-16 md:mt-24">
        <h2 className="text-3xl md:text-4xl font-bold">Results You Can Expect</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="border border-[#dd8e27] rounded-lg p-6 flex flex-col items-center justify-center text-center">
            <Sparkles className="text-[#dd8e27] h-8 w-8 mb-3" />
            <h3 className="font-semibold text-xl">3X Higher Opens</h3>
            <p className="text-gray-600 text-sm">
              Compared to traditional SMS or email campaigns.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1 }} className="border border-[#dd8e27] rounded-lg p-6 flex flex-col items-center justify-center text-center">
            <Rocket className="text-[#dd8e27] h-8 w-8 mb-3" />
            <h3 className="font-semibold text-xl">48% Better Engagement</h3>
            <p className="text-gray-600 text-sm">
              Customers respond faster and interact more with branded messages.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2 }} className="border border-[#dd8e27] rounded-lg p-6 flex flex-col items-center justify-center text-center">
            <MessageSquareText className="text-[#dd8e27] h-8 w-8 mb-3" />
            <h3 className="font-semibold text-xl">22% More Redemptions</h3>
            <p className="text-gray-600 text-sm">
              Higher redemption rates for offers through verified handles.
            </p>
          </motion.div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 md:mt-24">
        <ReadyToJoin />
      </div>
    </div>
  );
};

export default WpPromotion;
