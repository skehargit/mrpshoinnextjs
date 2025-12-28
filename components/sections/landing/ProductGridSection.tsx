"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import RequestDemoButton from "@/components/common/shared/RequestDemoButton";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { when: "beforeChildren", staggerChildren: 0.12 },
  },
  exit: { opacity: 0, y: 20, transition: { duration: 0.25 } },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const slideLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const slideRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

// TODO: point these to real images in /public (e.g. /products/cashback.webp, etc.)
const IMAGES = {
  cashback: "/products/loyalty-cashback-program.webp",
  wp: "/products/whatsapp-business-platform.webp",
  reward: "/products/referral-reward-program.webp",
  autoFollow: "/products/whatsapp-auto-followup.png",
  feedback: "/products/customer-review-management.webp",
  startai: "/products/ai-marketing-assistant.jpg",
  vip: "/products/vip-membership-club.png",
};

export function ProductsSection() {
  return (
    <section id="products" className="bg-white">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="mrp-container px-6 py-10"
      >
        {/* Heading */}
        <div className="max-w-4xl mx-auto text-center mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900"
          >
            MRP Products to Help You Grow Your Business
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-lg text-gray-600"
          >
            MRP Shop offers tools that work together to simplify management,
            automate engagement and grow customer loyalty.
          </motion.p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <RequestDemoButton />
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* 1. Loyalty & Cashback */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 leading-snug flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#dd8e27] text-white text-xs">
                  1
                </span>
                Best Loyalty & Cashback Software
              </h3>
              <p className="italic text-gray-700 text-sm border-l-4 border-[#dd8e27] pl-3">
                “Turn every customer into a repeat buyer with smart cashback programs.”
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Loyalty management for restaurants, cafes, clothing, grocery and D2C brands. Automate
                cashback, points and rewards to increase repeat purchases and retention.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Link
                href="/loyalty-program-and-cashback-software-for-retail"
                aria-label="Learn more about Loyalty Program & Cashback"
                className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          {/* 2. Branded WhatsApp */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 leading-snug flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#dd8e27] text-white text-xs">
                  2
                </span>
                Verified Branded WhatsApp
              </h3>
              <p className="italic text-gray-700 text-sm border-l-4 border-[#dd8e27] pl-3">
                “Your shop. Your name. Your verified WhatsApp.”
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Use a verified WhatsApp Business API with your brand name and green tick to send
                offers, cashback updates, discount alerts and loyalty notifications from a trusted
                channel.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Link
                href="/best-whatsapp-marketing-tool-india-for-small-businesses"
                aria-label="Learn more about Branded WhatsApp Handle"
                className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          {/* 3. Chat platform */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 leading-snug flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#dd8e27] text-white text-xs">
                  3
                </span>
                Real-Time Chat Platform
              </h3>
              <p className="italic text-gray-700 text-sm border-l-4 border-[#dd8e27] pl-3">
                "Talk. Convert. Retain."
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Manage customer chats, cashback queries, bookings and complaints from one dashboard
                via verified WhatsApp or web-based support.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Link
                href="/chat-with-customers-live-support-on-whatsapp"
                aria-label="Learn more about chat with customers"
                className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          {/* 4. WhatsApp Auto Follow-Up */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 leading-snug flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#dd8e27] text-white text-xs">
                  4
                </span>
                WhatsApp Auto Follow-Up
              </h3>
              <p className="italic text-gray-700 text-sm border-l-4 border-[#dd8e27] pl-3">
                “Bring back lost customers automatically.”
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Automatically send "We miss you" messages, cashback reminders, festival greetings and
                personalized offers to inactive customers.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Link
                href="/whatsapp-auto-followup-reminders-for-customers"
                aria-label="Learn more about WhatsApp Auto Follow-Up Software"
                className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          {/* 5. Rewards (Review & Refer) */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 leading-snug flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#dd8e27] text-white text-xs">
                  5
                </span>
                Review &amp; Refer Rewards
              </h3>
              <p className="italic text-gray-700 text-sm border-l-4 border-[#dd8e27] pl-3">
                “Turn reviews and referrals into growth with smart rewards.”
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Reward customers with cashback or loyalty points for authentic feedback and referrals,
                boosting trust, engagement and word-of-mouth.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                href="/review-and-earn-customer-rewards-program"
                aria-label="Learn more about Review and Earn"
                className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
              >
                Review &amp; Earn
              </Link>
              <Link
                href="/refer-and-earn-customer-referral-program"
                aria-label="Learn more about Refer and Earn"
                className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
              >
                Refer &amp; Earn
              </Link>
            </div>
          </motion.div>

          {/* 6. Feedback & Magic Review Link */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 leading-snug flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#dd8e27] text-white text-xs">
                  6
                </span>
                Feedback &amp; Magic Review Link
              </h3>
              <p className="italic text-gray-700 text-sm border-l-4 border-[#dd8e27] pl-3">
                “Turn customer feedback into 5-star reputation and real revenue.”
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Collect quick feedback and guide happy customers to leave reviews on the right
                platforms, boosting online reputation with minimal effort.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Link
                href="/feedback-magic-smart-review-link-generator"
                aria-label="Learn more about Feedback & Magic Review Link"
                className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          {/* 7. AI Marketing Agent */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 leading-snug flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#dd8e27] text-white text-xs">
                  7
                </span>
                AI Marketing Agent
              </h3>
              <p className="italic text-gray-700 text-sm border-l-4 border-[#dd8e27] pl-3">
                “Your 24x7 digital growth partner.”
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Automatically create custom posters, WhatsApp campaigns, Instagram creatives and offer
                banners tailored to your shop’s growth.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Link
                href="/digital-marketing-agent-ai-promotion-tool"
                aria-label="Learn more about AI-Powered Digital Marketing Agent for Shops"
                className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          {/* 8. VIP Program */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 leading-snug flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#dd8e27] text-white text-xs">
                  8
                </span>
                VIP Membership Program
              </h3>
              <p className="italic text-gray-700 text-sm border-l-4 border-[#dd8e27] pl-3">
                "Make your best customers feel special."
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Create an exclusive VIP club with early access deals, bonus cashback, special
                discounts and priority services for your top spenders.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Link
                href="/vip-membership-loyalty-and-rewards-program"
                aria-label="Learn more about VIP Membership Program"
                className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default ProductsSection;