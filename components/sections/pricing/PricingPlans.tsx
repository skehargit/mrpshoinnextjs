"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import PremiumPlans from "./PremiumPlans";
import WhatsappPricing from "./WhatsAppSection";
import AIPosterGenerator from "./AIPosterSection";


const Plans = () => {
  const [currency, setCurrency] = useState<string>("INR");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentParams = useMemo(() => {
    return new URLSearchParams(searchParams?.toString());
  }, [searchParams]);

  const openLeadForm = () => {
    const params = new URLSearchParams(currentParams.toString());
    params.set("offerForm", "true");
    params.set("lead_source", "pricing_page");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="py-6 px-4 lg:px-10" id="plans">
      <div className="text-center px-6 py-4">
        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
          Premium Marketing Solutions
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-3">
          Grow Your Business with Premium Marketing Tools
        </h2>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          All-in-one platform for{" "}
          <span className="text-amber-600 font-semibold">loyalty programs</span>,{" "}
          <span className="text-green-600 font-semibold">WhatsApp marketing</span>,{" "}
          <span className="text-blue-600 font-semibold">on-brand media content</span>, and{" "}
          <span className="text-purple-600 font-semibold">Instagram posting</span>
        </p>
      </div>
      <PremiumPlans currency={currency} setCurrency={setCurrency} />
      <AIPosterGenerator currency={currency} />
      <WhatsappPricing currency={currency} />

      {/* CTA Banner */}
      <div className="mt-12 mb-8 mx-auto max-w-4xl">
        <div className="bg-white border-2 border-purple-200 rounded-2xl p-8 md:p-10 text-center shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-3">
              Still sending promotions manually?
            </h3>
            <p className="text-gray-600 text-lg md:text-xl mb-6 max-w-2xl mx-auto">
              Automate WhatsApp, reward loyalty, and watch repeat visits climb{" "}
              <span className="text-purple-600 font-bold">40%</span>. Try it free.
            </p>
            <button
              onClick={openLeadForm}
              className="inline-flex items-center gap-2 bg-linear-to-r from-purple-500 via-purple-600 to-indigo-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 group"
            >
              <span>Start Free Trial</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <p className="text-gray-500 text-sm mt-4">
              No credit card required • Setup in 5 minutes
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Plans;
