"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Gift,
  Share2,
  UsersRound,
  TrendingUp,
  Sparkles,
  Star,
} from "lucide-react";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";

export const dynamic = 'force-dynamic';

const ReferEarn = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Suspense fallback={<div>Loading...</div>}>
        <OfferFormModalPortal />
      </Suspense>
      {/* Hero Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-5">
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Refer & Earn Loyalty Program for Indian Businesses
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="text-lg italic text-gray-700">
            "Turn Customers into Brand Ambassadors"
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="text-gray-700 text-base md:text-lg">
            Boost customer acquisition by launching your own{" "}
            <strong>Refer & Earn program</strong>. Give existing customers
            cashback, discounts, or rewards when they bring in{" "}
            <strong>new buyers</strong>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="flex flex-wrap gap-3">
            <Suspense fallback={<div>Loading...</div>}>
              <RequestDemoButtonWrapper />
            </Suspense>
          </motion.div>
        </motion.div>

        {/* Hero Visual Placeholder */}
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="h-[280px] sm:h-[340px] md:h-[420px] w-full rounded-xl flex items-center justify-center relative">
          <Image
            src="/products/referral-reward-program.webp"
            alt="Refer and earn"
            fill
            className="object-contain rounded-xl"
          />
        </motion.div>
      </div>

      {/* How It Works */}
      <div className="mt-16 md:mt-24">
        <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="bg-white h-[200px] rounded-xl border shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <Gift className="text-[#dd8e27] h-6 w-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Create Offers Easily</h3>
                <p className="text-gray-600 text-sm">
                  Design referral cashback or discount offers in minutes.
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500">Quick setup</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white h-[200px] rounded-xl border shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <Share2 className="text-[#dd8e27] h-6 w-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Easy Sharing</h3>
                <p className="text-gray-600 text-sm">
                  Customers share referral links directly on WhatsApp.
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500">Simple & viral</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white h-[200px] rounded-xl border shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <UsersRound className="text-[#dd8e27] h-6 w-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Rewards for Both</h3>
                <p className="text-gray-600 text-sm">
                  Referrer & referee get instant cashback or rewards.
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500">Win-win growth</div>
          </motion.div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-16 md:mt-24">
        <h2 className="text-3xl md:text-4xl font-bold">Results You Can Expect</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="border border-[#dd8e27] rounded-lg p-6 flex flex-col items-center justify-center text-center">
            <TrendingUp className="text-[#dd8e27] h-8 w-8 mb-3" />
            <h3 className="font-semibold text-xl">56% Lower CAC</h3>
            <p className="text-gray-600 text-sm">
              Reduce acquisition costs with customer-driven referrals.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1 }} className="border border-[#dd8e27] rounded-lg p-6 flex flex-col items-center justify-center text-center">
            <Sparkles className="text-[#dd8e27] h-8 w-8 mb-3" />
            <h3 className="font-semibold text-xl">2.5X More Walk-ins</h3>
            <p className="text-gray-600 text-sm">
              Drive more footfall through word-of-mouth marketing.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2 }} className="border border-[#dd8e27] rounded-lg p-6 flex flex-col items-center justify-center text-center">
            <Star className="text-[#dd8e27] h-8 w-8 mb-3" />
            <h3 className="font-semibold text-xl">78% Higher Retention</h3>
            <p className="text-gray-600 text-sm">
              Customers gained via referrals stay loyal longer.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ReferEarn;
