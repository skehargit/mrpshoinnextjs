"use client";

import { useState, Suspense } from "react";
import { MessageSquare, Link2, Star, TrendingUp } from "lucide-react";
import RequestDemoButtonWrapper from "@/components/common/shared/RequestDemoButtonWrapper";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";
import LeadGenModal from "@/components/common/Lead/LeadGenModal";
import { Toaster } from "react-hot-toast";

export const dynamic = 'force-dynamic';

const FeedbackMagic = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <Suspense fallback={<div>Loading...</div>}>
        <OfferFormModalPortal />
      </Suspense>
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed top-0 left-0 h-screen w-screen bg-black/50 z-50 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="h-fit w-fit"
          >
            <LeadGenModal onClose={() => setIsModalOpen(false)} />
          </div>
          <Toaster position="top-right" reverseOrder={false} />
        </div>
      )}
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Google Review Booster
        </h1>
        <p className="text-lg text-gray-600 italic mb-4">
          "Collect More Feedback. Get Better Ratings."
        </p>
        <p className="text-gray-700 text-base md:text-lg">
          Boost your ratings with MRP Shop’s {""}
          <strong>Google Review Booster</strong>. Collect {""}
          <strong>instant Google ratings</strong>, complaints, and suggestions
          via a <strong>single tap on WhatsApp</strong>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <button onClick={() => setIsModalOpen(true)} className="px-6 py-2.5 bg-[#dd8e27] hover:bg-[#c9791d] text-white rounded-lg font-semibold transition">
            Try Review Booster Free
          </button>
          <button
            onClick={() => {
              const el = document.getElementById("how-it-works");
              if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="px-6 py-2.5 border border-[#dd8e27] text-[#dd8e27] rounded-lg font-semibold hover:bg-[#fff4e6] transition"
          >
            See How It Works
          </button>
          <Suspense fallback={<div>Loading...</div>}>
            <RequestDemoButtonWrapper />
          </Suspense>
        </div>
      </div>

      {/* How It Works */}
      <div id="how-it-works" className="mt-14">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center text-center">
            <Link2 className="h-8 w-8 text-[#dd8e27] mb-3" />
            <h3 className="font-semibold text-lg">1. Tap the Magic Link</h3>
            <p className="text-gray-600 text-sm mt-2">
              Customer taps a single WhatsApp link to start feedback.
            </p>
          </div>
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center text-center">
            <MessageSquare className="h-8 w-8 text-[#dd8e27] mb-3" />
            <h3 className="font-semibold text-lg">2. Share Experience</h3>
            <p className="text-gray-600 text-sm mt-2">
              Customer chooses rating and quickly shares review.
            </p>
          </div>
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center text-center">
            <Star className="h-8 w-8 text-[#dd8e27] mb-3" />
            <h3 className="font-semibold text-lg">3. Review Published</h3>
            <p className="text-gray-600 text-sm mt-2">
              Reviews appear instantly on Google, Zomato, Justdial, etc.
            </p>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
          Results You Can Expect
        </h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center">
            <TrendingUp className="h-8 w-8 text-[#dd8e27] mb-3" />
            <p className="font-semibold text-lg">3X Faster</p>
            <p className="text-gray-600 text-sm mt-1">
              Review collection process.
            </p>
          </div>
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center">
            <Star className="h-8 w-8 text-[#dd8e27] mb-3" />
            <p className="font-semibold text-lg">65% Higher</p>
            <p className="text-gray-600 text-sm mt-1">Positive ratings.</p>
          </div>
          <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-center">
            <MessageSquare className="h-8 w-8 text-[#dd8e27] mb-3" />
            <p className="font-semibold text-lg">Improved SEO</p>
            <p className="text-gray-600 text-sm mt-1">
              Higher local search visibility.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackMagic;
