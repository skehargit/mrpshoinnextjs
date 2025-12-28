"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import RequestDemoButton from "@/components/common/shared/RequestDemoButton";

const IMAGES = {
  cashback: "/products/loyalty-cashback-program.webp",
  wp: "/products/whatsapp-business-platform.webp",
  reward: "/products/referral-reward-program.webp",
  startai: "/products/ai-marketing-assistant.jpg",
  feedback: "/products/customer-review-management.webp",
  vip: "/products/vip-membership-club.png",
  autoFollow: "/products/whatsapp-auto-followup.png",
} as const;

const Products = () => {
  const { cashback, wp, reward, startai, feedback, vip, autoFollow } = IMAGES;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.12 },
    },
    exit: { opacity: 0, y: 20, transition: { duration: 0.25 } },
  };

  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const slideLeft: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };
  const slideRight: Variants = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="px-6 py-16 "
      id="products"
    >
      <div className="max-w-7xl mx-auto text-center mb-12">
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
          className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto"
        >
          MRP Shop offers a range of tools designed to simplify management and
          enhance customer experience. Empower your business with solutions that
          drive sales and loyalty.
        </motion.p>
      </div>

      {/* Product Section */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto"
      >
        {/* 1st product: image right, content left */}
        {/* Content */}
        <motion.div variants={slideLeft} className="space-y-6 md:order-1">
          <h2 className="text-2xl font-semibold text-gray-900 leading-snug">
            <span className="mr-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#dd8e27] text-white text-xs">1</span>
            Best Loyalty Program & Cashback Software for Indian Retailers
          </h2>

          <p className="italic text-gray-700 text-lg border-l-4 border-[#dd8e27] pl-4">
            “Turn Every Customer into a Repeat Buyer with Smart Cashback
            Programs”
          </p>

          <p className="text-gray-600 leading-relaxed">
            MRP Shop offers India’s best loyalty management software for
            restaurants, cafes, clothing stores, grocery shops, and D2C brands.
            With our cashback & reward system, you increase repeat purchases,
            improve customer retention, and build long-term loyalty — all
            automated.
          </p>

          <div className="flex gap-4 items-center">
            <RequestDemoButton />
            <Link
              href="/loyalty-program-and-cashback-software-for-retail"
              aria-label="Learn more about WhatsApp Auto Follow-Up Software"
              className="text-[#dd8e27] font-semibold hover:underline underline-offset-2"
            >
              Learn More
            </Link>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div variants={slideRight} className="flex justify-center md:order-2">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            src={cashback}
            alt="Loyalty Program"
            className="w-full max-w-md rounded-xl shadow-lg"
          />
        </motion.div>
      </motion.div>

      {/* Second Product Section (Image Left, Content Right) */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto mt-16"
      >
        {/* 2nd product: image left, content right */}
        <motion.div variants={slideLeft} className="flex justify-center md:order-1">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            src={wp}
            alt="Verified Branded WhatsApp Marketing"
            className="w-full max-w-md rounded-xl shadow-lg"
          />
        </motion.div>

        {/* Content (right) */}
        <motion.div variants={slideRight} className="space-y-6 md:order-2">
          <h2 className="text-2xl font-semibold text-gray-900 leading-snug">
            <span className="mr-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#dd8e27] text-white text-xs">2</span>
            Verified Branded WhatsApp Marketing for Businesses
          </h2>

          <p className="italic text-gray-700 text-lg border-l-4 border-[#dd8e27] pl-4">
            “Your Shop. Your Name. Your Verified WhatsApp.”
          </p>

          <p className="text-gray-600 leading-relaxed">
            Use a <strong>verified WhatsApp Business API</strong> account with
            your
            <strong> brand name and green tick</strong>. Send{" "}
            <strong>offers, cashback updates, discount alerts,</strong> and{" "}
            <strong>loyalty notifications</strong> from a trusted, branded
            channel. Build instant credibility with your customers.
          </p>
          <div className="flex items-center gap-4 mt-3">
            <RequestDemoButton />
            <Link
              href="/best-whatsapp-marketing-tool-india-for-small-businesses"
              aria-label="Learn more about Branded WhatsApp Handle"
              className="text-[#dd8e27] font-semibold hover:underline underline-offset-2"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </motion.div>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto mt-16"
      >
        {/* Even product: image right, content left */}
        <motion.div variants={slideRight} className="flex justify-center md:order-2">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            src={wp}
            alt="Verified Branded WhatsApp Marketing"
            className="w-full max-w-md rounded-xl shadow-lg"
          />
        </motion.div>

        {/* Content (left) */}
        <motion.div variants={slideLeft} className="space-y-6 md:order-1">
          
          {/* Real-Time Chat Platform content */}
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-gray-900">
              <span className="mr-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#dd8e27] text-white text-xs">3</span>
              Real-Time Chat Platform for Shops & Restaurants
            </h3>
            <p className="italic text-gray-700 border-l-4 border-[#dd8e27] pl-4">
              "Talk. Convert. Retain."
            </p>
            <p className="text-gray-600 leading-relaxed">
              Manage <strong>customer chats, cashback queries, bookings, and complaints</strong> from one dashboard.
              MRP Shop lets you chat directly via <strong>verified WhatsApp</strong> or <strong>web-based support</strong>.
            </p>
          </div>
          <div className="mt-3">
            <Link
              href="/chat-with-customers-live-support-on-whatsapp"
              aria-label="Learn more about Loyalty Program & Cashback"
              className="text-[#dd8e27] font-semibold hover:underline underline-offset-2"
            >
              Learn More
            </Link>
          </div>
          <div className="mt-4">
            <RequestDemoButton />
          </div>
          
        </motion.div>
      </motion.div>
      {/* WhatsApp Auto Follow-Up Software for Shops & Restaurants */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto mt-16"
      >
        {/* 3rd product: image right, content left */}
        <motion.div variants={slideLeft} className="space-y-6 md:order-1">
          <h2 className="text-2xl font-semibold text-gray-900 leading-snug">
            <span className="mr-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#dd8e27] text-white text-xs">4</span>
            WhatsApp Auto Follow-Up Software for Shops & Restaurants
          </h2>
          <p className="italic text-gray-700 text-lg border-l-4 border-[#dd8e27] pl-4">
            "Bring Back Lost Customers Automatically"
          </p>
          <p className="text-gray-600 leading-relaxed">
            Never lose customers again! MRP Shop’s <strong>WhatsApp auto follow-up software</strong> automatically
            sends <strong>“We miss you” messages</strong>, <strong>cashback reminders</strong>, <strong>festival greetings</strong>,
            and <strong>personalized offers</strong> to inactive customers.
          </p>

          <div className="flex items-center gap-4">
            <RequestDemoButton />
            <Link
              href="/whatsapp-auto-followup-reminders-for-customers"
              aria-label="Learn more about WhatsApp Auto Follow-Up Software"
              className="text-[#dd8e27] font-semibold hover:underline underline-offset-2"
            >
              Learn More
            </Link>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div variants={slideRight} className="flex justify-center md:order-2">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            src={autoFollow}
            alt="WhatsApp Auto Follow-Up"
            className="w-full max-w-md rounded-xl shadow-lg"
            loading="lazy"
          />
        </motion.div>
      </motion.div>

      {/* Rewards Section */}
      {/* Earn Rewards Section */}
      {/* 4th product (Rewards): image left, content right */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="max-w-7xl mx-auto px-6 mt-20"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content (right on md) */}
          <motion.div variants={slideRight} className="space-y-6 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
              <span className="mr-3 inline-flex items-center justify-center h-7 w-7 rounded-full bg-[#dd8e27] text-white text-xs">5</span>
              Earn Rewards <span className="text-[#dd8e27]">Effortlessly</span>
            </h2>
            <p className="italic text-gray-700 text-lg border-l-4 border-[#dd8e27] pl-4">
              “Turn <strong>reviews</strong> and <strong>referrals</strong> into
              growth with smart rewards.”
            </p>

            {/* Review & Refer Points */}
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  ⭐ Review & Earn
                </h3>
                <p>
                  Encourage your customers to share{" "}
                  <strong>authentic feedback</strong> on trusted platforms.
                  Reward them with <strong>cashback</strong> or{" "}
                  <strong>loyalty points</strong>, building <em>trust</em> and{" "}
                  <em>engagement</em>.
                </p>
                <div className="mt-1">
                  <Link
                    href="/review-and-earn-customer-rewards-program"
                    aria-label="Learn more about Review and Earn"
                    className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  🤝 Refer & Earn
                </h3>
                <p>
                  Launch a simple <strong>referral program</strong> where both
                  the <strong>referrer</strong>
                  and the <strong>new customer</strong> benefit. Increase{" "}
                  <em>word-of-mouth marketing</em>, attract new buyers, and
                  improve <strong>customer retention</strong>.
                </p>
                <div className="mt-1">
                  <Link
                    href="/refer-and-earn-customer-referral-program"
                    aria-label="Learn more about Refer and Earn"
                    className="text-[#dd8e27] text-sm font-semibold hover:underline underline-offset-2"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <RequestDemoButton />
            </div>
          </motion.div>

          {/* Image (left on md) */}
          <motion.div variants={slideLeft} className="flex justify-center md:order-1">
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              src={reward}
              alt="Customer Rewards Program - Review and Refer"
              className="w-full max-w-md rounded-xl"
              loading="lazy"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* 5th product: Feedback & Magic Review Link (image right, content left) */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto mt-16"
      >
        {/* Content (left on md) */}
        <motion.div variants={slideLeft} className="space-y-6 md:order-1">
          <h2 className="text-2xl font-semibold text-gray-900 leading-snug">
            <span className="mr-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#dd8e27] text-white text-xs">6</span>
            Feedback & Magic Review Link
          </h2>

          <p className="italic text-gray-700 text-lg border-l-4 border-[#dd8e27] pl-4">
            “Turn customer feedback into <strong>5-star reputation</strong> and real <strong>revenue</strong>.”
          </p>

          <p className="text-gray-600 leading-relaxed">
            Collect quick feedback with smart links that make it easy for customers to review. Simplify the review process and boost your online credibility with minimal effort.
          </p>

          <div className="flex items-center gap-4">
            <RequestDemoButton />
            <Link
              href="/feedback-magic-smart-review-link-generator"
              aria-label="Learn more about Feedback & Magic Review Link"
              className="text-[#dd8e27] font-semibold hover:underline underline-offset-2"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
        {/* Image (right on md) */}
        <motion.div variants={slideRight} className="flex justify-center md:order-2">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            src={feedback}
            alt="Feedback & Magic Review Link"
            className="w-full max-w-md rounded-xl"
            loading="lazy"
          />
        </motion.div>
      </motion.div>

      {/* 6th product: AI-Powered Digital Marketing Agent (image left, content right) */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto mt-16"
      >
        {/* Image (left on md) */}
        <motion.div variants={slideLeft} className="flex justify-center md:order-1">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            src={startai}
            alt="AI-Powered Digital Marketing Agent"
            className="w-full max-w-md rounded-xl shadow-lg"
            loading="lazy"
          />
        </motion.div>

        {/* Content (right on md) */}
        <motion.div variants={slideRight} className="space-y-6 md:order-2">
          <h2 className="text-2xl font-semibold text-gray-900 leading-snug">
            <span className="mr-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#dd8e27] text-white text-xs">7</span>
            AI-Powered Digital Marketing Agent for Shops
          </h2>
          <p className="italic text-gray-700 text-lg border-l-4 border-[#dd8e27] pl-4">
            “Your 24x7 Digital Growth Partner”
          </p>
          <p className="text-gray-600 leading-relaxed">
            MRP Shop’s <strong>AI marketing assistant</strong> creates <strong>custom posters</strong>,
            <strong> WhatsApp campaigns</strong>, <strong>Instagram creatives</strong>, and <strong>offer banners</strong> —
            all optimized for your shop’s growth.
          </p>

          <div className="flex items-center gap-4">
            <RequestDemoButton />
            <Link
              href="/digital-marketing-agent-ai-promotion-tool"
              aria-label="Learn more about AI-Powered Digital Marketing Agent for Shops"
              className="text-[#dd8e27] font-semibold hover:underline underline-offset-2"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* 7th product: VIP Membership Program (image right, content left) */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        className="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto mt-16"
      >
        {/* Content (right on md) */}
        <motion.div variants={slideRight} className="space-y-6 md:order-2">
          <h2 className="text-2xl font-semibold text-gray-900 leading-snug">
            <span className="mr-2 inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#dd8e27] text-white text-xs">8</span>
            VIP Membership Program for High-Spending Customers
          </h2>
          <p className="italic text-gray-700 text-lg border-l-4 border-[#dd8e27] pl-4">
            "Make Your Best Customers Feel Special, This is what big Brands are good at"
          </p>
          <p className="text-gray-600 leading-relaxed">
            Build an exclusive VIP club for loyal customers. Offer <strong>early access deals</strong>,
            <strong> bonus cashback</strong>, <strong>special discounts</strong>, and <strong>priority services</strong>
            to your top spenders. Elevate brand loyalty and lifetime value with premium experiences.
          </p>

          <div className="flex items-center gap-4">
            <RequestDemoButton />
            <Link
              href="/vip-membership-loyalty-and-rewards-program"
              aria-label="Learn more about VIP Membership Program"
              className="text-[#dd8e27] font-semibold hover:underline underline-offset-2"
            >
              Learn More
            </Link>
          </div>
        </motion.div>

        {/* Image (right on md) */}
        <motion.div variants={slideRight} className="flex justify-center md:order-2">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            src={vip}
            alt="VIP Membership Program"
            className="w-full max-w-md rounded-xl"
            loading="lazy"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Products;
