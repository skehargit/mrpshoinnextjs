"use client";

import { Suspense } from "react";
import { HeroSection } from "@/components/sections/landing/HeroSection";
import HorizontalScroller from "@/components/sections/landing/InfiniteCards";
import Products from "@/components/sections/landing/ProductsSection";
import BlogSection from "@/components/sections/landing/BlogSection";
import HowItWorks from "@/components/sections/landing/HowItWorksSection";
import Plans from "@/components/sections/pricing/PricingPlans";
import FaqSection from "@/components/sections/common/FAQSection";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";
import TestimonialVideo from "@/components/common/shared/TestimonialVideo";
import VideoSection from "@/components/common/shared/VideoSection";

export default function HomeContent() {
  return (
    <>
      {/* SEO-Optimized H1 for Business Growth Platform */}
      <h1 className="sr-only">
        MRP Shop - Complete Business Growth Platform | WhatsApp Marketing &
        Loyalty Programs
      </h1>

      <Suspense fallback={<div>Loading...</div>}>
        <OfferFormModalPortal />
      </Suspense>

      <div className="mx-auto w-full max-w-6xl">
        {/* Hero Section - WhatsApp Marketing & Business Growth Focus */}
        <HeroSection />

        {/* Social Proof - Business Success Stories */}
        <HorizontalScroller />
        {/* Customer Testimonials - Business Growth Results */}
        <TestimonialVideo />
        
        {/* Core Products - WhatsApp Marketing Tools */}
        <Products />

        
        {/* Watch How It Works - Product Walkthrough */}
        <div className="py-12 sm:py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
                Watch How It Works
              </h2>
              <p className="mt-2 text-gray-600">
                A quick walkthrough of our product in action.
              </p>
            </div>

            <div className="relative w-full overflow-hidden rounded-xl shadow-xl ring-1 ring-black/5 bg-black">
              <div className="relative w-full pt-[56.25%]">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube.com/embed/bM3Z1t4Ahgw"
                  title="Product walkthrough"
                  loading="lazy"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
        {/* Blog Section - Marketing Tips & Strategies */}
        <BlogSection />

        {/* How It Works - Business Automation Process */}
        <div className="mt-16 md:mt-20">
          <HowItWorks />
        </div>

        {/* Pricing Plans - Business Growth Solutions */}
        <Suspense fallback={<div>Loading pricing plans...</div>}>
          <Plans />
        </Suspense>

        {/* FAQ Section - Business Questions & Answers */}
        <FaqSection />
      </div>
    </>
  );
}
