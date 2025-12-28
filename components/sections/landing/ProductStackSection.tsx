'use client';

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";

interface ProductCardConfig {
  title: string;
  description: string;
  image: string;
  color: string;
}

const products: ProductCardConfig[] = [
  {
    title: "Loyalty & Cashback",
    description:
      "Automate cashback, points and rewards so every visit turns into repeat business.",
    image: "/products/loyalty-cashback-program.webp",
    color: "#fef3e7",
  },
  {
    title: "Branded WhatsApp",
    description:
      "Send offers, alerts and loyalty updates from a verified WhatsApp with your brand.",
    image: "/products/whatsapp-business-platform.webp",
    color: "#e8f5ff",
  },
  {
    title: "Chat Platform",
    description:
      "Handle chats, questions and bookings from one dashboard via WhatsApp or web chat.",
    image: "/products/whatsapp-business-platform.webp",
    color: "#f2f4ff",
  },
  {
    title: "WhatsApp Auto Follow-Up",
    description:
      'Automatically send "We miss you" reminders, festival greetings and offers to inactive customers.',
    image: "/products/whatsapp-auto-followup.png",
    color: "#fff0f3",
  },
  {
    title: "Rewards (Review & Refer)",
    description:
      "Reward customers for reviews and referrals to boost word-of-mouth and trust.",
    image: "/products/referral-reward-program.webp",
    color: "#f0f9ff",
  },
  {
    title: "Feedback & Magic Review Link",
    description:
      "Collect feedback quickly and guide happy customers to post 5-star reviews.",
    image: "/products/customer-review-management.webp",
    color: "#f9f5ff",
  },
  {
    title: "AI Marketing Agent",
    description:
      "Generate posters, WhatsApp campaigns and social creatives tailored to your shop.",
    image: "/products/ai-marketing-assistant.jpg",
    color: "#ecfdf3",
  },
  {
    title: "VIP Membership Program",
    description:
      "Create an exclusive club with bonus cashback, early access and special perks.",
    image: "/products/vip-membership-club.png",
    color: "#fff7ed",
  },
];

interface CardProps extends ProductCardConfig {
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

function ProductCard({ index, title, description, image, color, progress, range, targetScale }: CardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={ref}
      className="h-screen flex items-center justify-center sticky top-0 bg-linear-gradient-to-b from-slate-950 via-slate-950 to-black"
    >
      <motion.div
        style={{
          backgroundColor: color,
          scale,
          top: `calc(-6vh + ${index * 24}px)`,
        }}
        className="relative -top-[20%] flex flex-col h-[430px] w-[90%] sm:w-[80%] lg:w-[70%] rounded-2xl lg:p-8 sm:p-6 p-4 shadow-xl shadow-black/30 origin-top overflow-hidden"
      >
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 text-center">
          {title}
        </h2>
        <div className="mt-4 flex h-full gap-6">
          <div className="w-[52%] sm:w-[45%] flex items-center">
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              {description}
            </p>
          </div>
          <div className="relative w-[48%] sm:w-[55%] h-full rounded-xl overflow-hidden bg-slate-900/10">
            <motion.div className="w-full h-full" style={{ scale: imageScale }}>
              <Image
                src={image}
                alt={title}
                fill
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 340px, 260px"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function StackedProductsSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="bg-slate-950 text-white" aria-label="MRP product highlights">
      <div ref={containerRef} className="relative">
        <div className="h-[60vh] w-full grid place-content-center border-b border-slate-800/60">
          <div className="relative px-6 text-center">
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[54px_54px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-3">
              MRP PRODUCT EXPERIENCES
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[120%]">
              Scroll through our
              <br className="hidden sm:block" /> core products
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
              See how MRP Shop stacks loyalty, WhatsApp, AI and rewards into one
              powerful customer engine.
            </p>
          </div>
        </div>

        <div className="bg-slate-950">
          {products.map((product, index) => {
            const targetScale = 1 - (products.length - index) * 0.04;

            return (
              <ProductCard
                key={product.title}
                index={index}
                title={product.title}
                description={product.description}
                image={product.image}
                color={product.color}
                progress={scrollYProgress}
                range={[index * 0.2, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </div>

        <div className="bg-slate-950 pb-16 pt-10">
          <div className="mx-auto max-w-4xl text-center">
            <h3 className="text-4xl sm:text-5xl font-semibold uppercase tracking-tight bg-linear-to-r from-slate-200 to-slate-500 bg-clip-text text-transparent">
              MRP Stack
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              One connected experience across loyalty, communication and rewards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
