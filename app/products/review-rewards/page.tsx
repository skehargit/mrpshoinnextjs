"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Gift,
  Star,
  ThumbsUp,
  Sparkles,
  TrendingUp,
  UsersRound,
  Share2,
  MessageCircle,
  Crown,
} from "lucide-react";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";

export const dynamic = 'force-dynamic';

const ReviewEarn = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <Suspense fallback={<div>Loading...</div>}>
        <OfferFormModalPortal />
      </Suspense>
      {/* Hero Section */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Get More 5-Star Ratings with Review & Earn Software
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="text-lg italic text-gray-700">
            "Reward Customers to Boost Your Online Reputation"
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="text-gray-700 text-base md:text-lg">
            Grow your <strong>Google, Zomato, and Justdial ratings</strong> with
            MRP Shop’s <strong>Review & Earn tool</strong>. Encourage customers
            to leave positive reviews and{" "}
            <strong>automatically reward them</strong> with cashback or loyalty
            points.
          </motion.p>

          {/* CTA Button */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="flex flex-wrap gap-4">
            <Suspense fallback={<div>Loading...</div>}>
              <RequestDemoButtonWrapper />
            </Suspense>
          </motion.div>
        </motion.div>

        {/* Hero Visuals */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full relative h-[220px] sm:h-[260px] md:h-[320px] lg:h-[380px]"
        >
          <Image
            src="/products/review-earn-program-qr-code.jpg"
            alt="Review & Earn QR Code for customer feedback"
            fill
            className="object-contain rounded-xl"
          />
        </motion.div>
      </div>

      {/* Extra Features Section */}
      <div className="mt-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Why Choose Review & Earn?
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: Share2, title: "Easy Sharing", desc: "Send review links via WhatsApp instantly." },
            { icon: MessageCircle, title: "Customer Engagement", desc: "Stay connected through automated messages." },
            { icon: Crown, title: "Loyalty Boost", desc: "Turn reviews into cashback & rewards." },
            { icon: Sparkles, title: "Reputation Growth", desc: "Build trust with 5-star ratings." },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition flex flex-col items-center text-center"
            >
              <item.icon className="h-10 w-10 text-[#dd8e27] mb-4" />
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="mt-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="bg-white rounded-xl border shadow p-6 flex flex-col items-center text-center hover:shadow-md transition">
            <Gift className="text-[#dd8e27] h-10 w-10 mb-4" />
            <h3 className="font-semibold text-lg">Auto WhatsApp Link</h3>
            <p className="text-gray-600 text-sm mt-2">
              After billing, customers receive an instant review link.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white rounded-xl border shadow p-6 flex flex-col items-center text-center hover:shadow-md transition">
            <ThumbsUp className="text-[#dd8e27] h-10 w-10 mb-4" />
            <h3 className="font-semibold text-lg">Submit Review</h3>
            <p className="text-gray-600 text-sm mt-2">
              Feedback collected on Google, Zomato, or Justdial.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white rounded-xl border shadow p-6 flex flex-col items-center text-center hover:shadow-md transition">
            <Star className="text-[#dd8e27] h-10 w-10 mb-4" />
            <h3 className="font-semibold text-lg">Reward Credited</h3>
            <p className="text-gray-600 text-sm mt-2">
              Cashback or loyalty points instantly given.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Results Section */}
      <div className="mt-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Results You Can Expect
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="p-6 rounded-xl border border-[#dd8e27] bg-white text-center hover:shadow-lg transition">
            <Sparkles className="text-[#dd8e27] h-10 w-10 mx-auto mb-4" />
            <h3 className="font-semibold text-xl">4.7★ Google Rating</h3>
            <p className="text-gray-600 text-sm mt-2">
              Achieved in 60 days by happy customers.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1 }} className="p-6 rounded-xl border border-[#dd8e27] bg-white text-center hover:shadow-lg transition">
            <TrendingUp className="text-[#dd8e27] h-10 w-10 mx-auto mb-4" />
            <h3 className="font-semibold text-xl">67% More Inbound Leads</h3>
            <p className="text-gray-600 text-sm mt-2">
              Driven by better online visibility.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2 }} className="p-6 rounded-xl border border-[#dd8e27] bg-white text-center hover:shadow-lg transition">
            <UsersRound className="text-[#dd8e27] h-10 w-10 mx-auto mb-4" />
            <h3 className="font-semibold text-xl">2X More Walk-Ins</h3>
            <p className="text-gray-600 text-sm mt-2">
              Increased footfall from improved reputation.
            </p>
          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default ReviewEarn;
