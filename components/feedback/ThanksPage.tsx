"use client";

import { useEffect } from "react";
import Link from "next/link";
import { leadFormSubmited } from "@/api/facebookPixelEvent";

const ThanksPage = () => {
  useEffect(() => {
    // FB Pixel: lead form submitted
    leadFormSubmited();
    // Google Ads conversion tracking
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-17589109814/HL7KCKn03acbELaIksNB",
        value: 1.0,
        currency: "INR",
      });
    }
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <div className="bg-linear-to-br from-amber-50 via-white to-amber-100 min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center mt-12">
        <div className="mb-8 animate-bounce">
          <div className="w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center mx-auto shadow-md">
            <svg
              className="w-12 h-12 text-amber-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
          </div>
        </div>

        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          Thank You! 🎉
        </h1>
        <p className="text-2xl text-gray-700 mb-4">
          Your demo request has been received
        </p>
        <p className="text-lg text-gray-700 mb-12 max-w-xl mx-auto">
          Our team will contact you within the next 2 hours to schedule your
          personalized demo of MRP Shop.
        </p>

        <div className="bg-white/95 rounded-3xl p-8 shadow-xl mb-12 text-left border border-amber-200">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">
            What Happens Next?
          </h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center shrink-0">
                1
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1 text-gray-900">
                  We'll Call You
                </h3>
                <p className="text-gray-600">
                  Our product specialist will reach out within 2 hours to
                  understand your business needs.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 font-bold flex items-center justify-center shrink-0">
                2
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1 text-gray-900">
                  Personalized Demo
                </h3>
                <p className="text-gray-600">
                  We'll show you exactly how MRP Shop can help your specific
                  business grow.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center shrink-0">
                3
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1 text-gray-900">
                  Get Started
                </h3>
                <p className="text-gray-600">
                  If you like what you see, we'll help you set up your account
                  in minutes.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-2">
          <Link
            href="/pricing"
            className="cursor-pointer inline-flex items-center hover:shadow-lg justify-center rounded-full px-6 py-3 text-sm sm:text-base font-semibold tracking-wide text-gray-900 bg-linear-to-r border border-amber-500 shadow-md from-amber-300 via-amber-200 to-amber-400 active:scale-[0.98] transition-all duration-200 ease-out"
          >
            View Pricing & Plans
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-gray-300 text-gray-700 font-medium bg-white/90 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm"
          >
            Back to Home
          </Link>
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-amber-50 border border-amber-200 text-left sm:text-center shadow-sm">
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            <span className="block text-base font-semibold text-gray-900 mb-2">
              Need immediate assistance?
            </span>
            <span className="block mb-2">
              WhatsApp us at
              <a
                href="https://wa.me/919958508205"
                className="inline-flex items-center px-3 py-1 ml-1 rounded-full bg-white text-amber-700 font-semibold shadow-sm hover:bg-amber-50 transition"
              >
                +91 99585 08205
              </a>
            </span>
            <span className="block">
              or call
              <a
                href="tel:+917878395226"
                className="inline-flex items-center px-3 py-1 ml-1 rounded-full bg-white text-amber-700 font-semibold shadow-sm hover:bg-amber-50 transition"
              >
                +91 78783 95226
              </a>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ThanksPage;
