"use client";

import { useState, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";
import PremiumPlans from "@/components/sections/pricing/PremiumPlans";
import WhatsappPricing from "@/components/sections/pricing/WhatsAppSection";
import AIPosterGenerator from "@/components/sections/pricing/AIPosterSection";

export default function PricingContent() {
  const [currency, setCurrency] = useState<string>("INR");

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key="pricing-page"
        className="min-h-screen bg-white"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {/* SEO-Optimized H1 for Pricing Page */}
        <h1 className="sr-only">MRP Shop Pricing Plans | WhatsApp Marketing & Loyalty Programs Pricing</h1>

        <Suspense fallback={<div>Loading...</div>}>
          <OfferFormModalPortal />
        </Suspense>

        {/* Hero - Flexible Pricing for Business Growth */}
        <motion.div
          className="relative overflow-hidden bg-linear-to-b from-yellow-50 to-white "
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="relative mx-auto max-w-7xl px-4 py-14 text-center md:py-20">
            <span className="inline-block rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700 md:text-sm">
              Flexible, transparent pricing
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
              Choose the perfect MRP Shop pricing plan for your business
            </h2>
            <p className="mt-5 mx-auto max-w-3xl text-base text-gray-700 md:text-lg lg:text-xl">
              Flexible pricing for WhatsApp marketing, loyalty programs, and customer engagement tools.
              Start lean, grow fast, and pay only for what you really need.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <Suspense fallback={<div>Loading...</div>}>
                <RequestDemoButtonWrapper />
              </Suspense>
              <a
                href="#plans"
                className="rounded-md border border-yellow-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#C07F02] hover:bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-yellow-200"
              >
                Explore Plans
              </a>
            </div>
            <div className="mt-6 text-xs text-gray-500 md:text-sm">
              Start free trial today · No hidden fees · Priority onboarding for premium plans
            </div>
          </div>
        </motion.div>

        <div className="w-full bg-white">
          {/* Main plans grid - WhatsApp Marketing & Loyalty Solutions */}
          <motion.div
            id="plans"
            className="mx-auto max-w-7xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Suspense fallback={<div>Loading pricing plans...</div>}>
              <PremiumPlans currency={currency} setCurrency={setCurrency} />
            </Suspense>
            <WhatsappPricing currency={currency} />
            <AIPosterGenerator currency={currency} />
          </motion.div>

          {/* CTA / social proof - Business Growth Results */}
          <motion.div
            className="bg-white "
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="mx-auto max-w-7xl px-4 py-12 text-center">
              <h3 className="bg-linear-to-r from-[#C07F02] via-[#e3c44d] to-[#C07F02] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent md:text-3xl">
                Join hundreds of growing businesses powering their marketing with MRP
              </h3>
              <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-linear-to-r from-[#C07F02] via-[#e3c44d] to-[#C07F02]" />
              <p className="mt-4 text-sm text-gray-600 md:text-base">
                From first sale to repeat customers, our tools help you build trust, drive engagement, and boost revenue.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.main>
    </AnimatePresence>
  );
}
