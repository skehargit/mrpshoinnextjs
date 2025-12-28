"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import { CheckCircle, TrendingUp, Repeat, Gift } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { clickedRequestDemo } from "@/api/facebookPixelEvent";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";

export const dynamic = 'force-dynamic';
const LoyaltyManagement = () => {
  const router = useRouter();
  return (
    <div className="w-full bg-white text-gray-800">
      <Suspense fallback={<div>Loading...</div>}>
        <OfferFormModalPortal />
      </Suspense>
      {/* Hero Section */}
      <div className="bg-orange-50 py-20 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 max-w-4xl mx-auto"
        >
          Best Loyalty Program & Cashback Software for{" "}
          <span className="text-[#dd8e27]">Indian Retailers</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg italic text-gray-600 max-w-2xl mx-auto"
        >
          "Turn every customer into a repeat buyer with smart cashback programs"
        </motion.p>
      </div>

      {/* Why Choose Us */}
      <div className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Image/Video Placeholder */}
        <motion.div className="relative w-full h-96 rounded-xl shadow-sm">
          <Image
            src="/products/loyalty-cashback-program.webp"
            alt="Loyalty program and cashback software"
            fill
            className="object-cover rounded-xl"
            loading="lazy"
          />
        </motion.div>

        {/* Content */}
        <motion.article
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            MRP Shop offers India’s{" "}
            <strong>best loyalty management software</strong> for{" "}
            <strong>
              restaurants, cafes, grocery shops, clothing stores, and D2C brands
            </strong>
            . With our <strong>cashback & reward system</strong>, you can:
          </p>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-2">
              <CheckCircle className="text-[#dd8e27]" size={20} />
              Increase repeat purchases automatically
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="text-[#dd8e27]" size={20} />
              Improve customer retention with rewards
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="text-[#dd8e27]" size={20} />
              Automate loyalty programs with zero hassle
            </li>
          </ul>
        </motion.article>
      </div>

      {/* How It Works */}
      <div className=" py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <motion.article
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-2">
              <Gift className="text-[#dd8e27]" size={20} /> Set cashback % or
              loyalty points per purchase
            </li>
            <li className="flex items-center gap-2">
              <Repeat className="text-[#dd8e27]" size={20} /> Customer earns
              rewards automatically
            </li>
            <li className="flex items-center gap-2">
              <TrendingUp className="text-[#dd8e27]" size={20} /> Cashback or
              points are redeemed on the next purchase
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="text-[#dd8e27]" size={20} /> Fully
              integrated with your <strong>POS billing system</strong>
            </li>
          </ul>
        </motion.article>

        {/* Explainer Video Placeholder */}
        <motion.div className="relative w-full h-96 rounded-xl shadow-sm">
          <Image
            src="/products/loyalty-program-cashback-retail-business.png"
            alt="How loyalty and cashback works"
            fill
            className="object-cover rounded-xl"
            loading="lazy"
          />
        </motion.div>
      </div>

      {/* Results */}
      <div className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-12">
          Results You Can Expect
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { value: "37%", label: "increase in repeat customers" },
            { value: "52%", label: "higher monthly revenue" },
            { value: "₹18,000+", label: "cashback redeemed monthly" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-orange-100 p-8 rounded-xl text-center shadow-sm hover:shadow-md transition"
            >
              <p className="text-4xl font-bold text-orange-600">{item.value}</p>
              <p className="text-gray-700 mt-2">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-gray-50 py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Suspense fallback={<div>Loading...</div>}>
              <RequestDemoButtonWrapper />
            </Suspense>
            <button
              onClick={() => {
                router.push(`/?offerForm=true`);
                clickedRequestDemo();
              }}
              className="border-2 border-[#d78010] text-[#d78010] px-6 py-3 rounded-xl hover:bg-[#fff6ef] transition"
            >
              Free Trial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyManagement;
