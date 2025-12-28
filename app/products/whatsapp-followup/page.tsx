"use client";
import { Suspense } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  RefreshCw,
  BellRing,
  UsersRound,
  Sparkles,
  TrendingUp,
  Clock,
} from "lucide-react";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";

export const dynamic = 'force-dynamic';

const AutoFollowup = () => {
  return (
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
      <Suspense fallback={<div>Loading...</div>}>
        <OfferFormModalPortal />
      </Suspense>
      {/* Decorative gradient */}
      <div className="pointer-events-none absolute -z-10 inset-x-0 -top-10 h-56 bg-linear-to-b from-[#fff4e6] to-transparent"></div>
      {/* Hero Section */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-5">
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            WhatsApp Auto Follow-Up Software for Shops & Restaurants
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="text-lg italic text-gray-700">
            "Bring Back Lost Customers Automatically"
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="text-gray-700 text-base md:text-lg">
            Never lose customers again! MRP Shop’s{" "}
            <strong>WhatsApp auto follow-up software</strong> automatically sends{" "}
            <strong>“We miss you” messages, cashback reminders, festival greetings, and personalized offers</strong>{" "}
            to inactive customers.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="flex flex-wrap gap-4">
            <Suspense fallback={<div>Loading...</div>}>
              <RequestDemoButtonWrapper />
            </Suspense>
          </motion.div>
        </motion.div>

        {/* Hero Visual */}
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="h-[280px] sm:h-[340px] md:h-[420px] w-full rounded-2xl flex items-center justify-center relative">
          <Image
            src="/products/whatsapp-auto-followup.png"
            alt="Auto follow-up on WhatsApp"
            fill
            className="object-contain rounded-2xl"
            loading="lazy"
          />
        </motion.div>
      </div>

      {/* How It Works */}
      <div className="mt-16 md:mt-24">
        <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="bg-white h-[200px] rounded-xl border shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <BellRing className="text-[#dd8e27] h-6 w-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Set Rules</h3>
                <p className="text-gray-600 text-sm">
                  Example: “Send offer if inactive for 10 days.”
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500">Custom triggers supported</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white h-[200px] rounded-xl border shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <RefreshCw className="text-[#dd8e27] h-6 w-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Automated Reminders</h3>
                <p className="text-gray-600 text-sm">
                  MRP Shop automatically sends WhatsApp follow-ups.
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500">No manual effort needed</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white h-[200px] rounded-xl border shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <UsersRound className="text-[#dd8e27] h-6 w-6 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Customers Return</h3>
                <p className="text-gray-600 text-sm">
                  Drive repeat visits with personalized re-engagement.
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-500">Boost customer loyalty</div>
          </motion.div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-16 md:mt-24">
        <h2 className="text-3xl md:text-4xl font-bold">Results You Can Expect</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="border border-[#dd8e27] rounded-lg p-6 flex flex-col items-center justify-center text-center">
            <Sparkles className="text-[#dd8e27] h-8 w-8 mb-3" />
            <h3 className="font-semibold text-xl">42% More Returning Customers</h3>
            <p className="text-gray-600 text-sm">
              Bring back customers who stopped engaging with your shop.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1 }} className="border border-[#dd8e27] rounded-lg p-6 flex flex-col items-center justify-center text-center">
            <TrendingUp className="text-[#dd8e27] h-8 w-8 mb-3" />
            <h3 className="font-semibold text-xl">31% Higher Revenue</h3>
            <p className="text-gray-600 text-sm">
              Increase sales per customer with targeted offers.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2 }} className="border border-[#dd8e27] rounded-lg p-6 flex flex-col items-center justify-center text-center">
            <Clock className="text-[#dd8e27] h-8 w-8 mb-3" />
            <h3 className="font-semibold text-xl">Save 5+ Hours Weekly</h3>
            <p className="text-gray-600 text-sm">
              No more manual follow-ups. Focus on running your shop.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AutoFollowup;

