"use client";

import { useMemo, useState } from "react";
import { forSeller, forCustomer, otherPartner } from "./FAQData";

type FaqItem = {
  title: string;
  description: string;
};

type ActiveTab = "seller" | "customer" | "partner";

const FaqSection= () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>("seller");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const dataMap: Record<ActiveTab, FaqItem[]> = useMemo(
    () => ({
      seller: forSeller,
      customer: forCustomer,
      partner: otherPartner,
    }),
    []
  );
  const current = dataMap[activeTab];

  return (
    <div className="max-w-6xl mx-auto py-10 px-4" id="faq">
      <h2 className="text-3xl font-semibold text-center text-[#d78010]">FAQ</h2>
      <h2 className="text-xl font-semibold text-center text-black">
        Have any questions ?
      </h2>
      <div className="flex justify-center gap-4 mt-4">
        <button
          onClick={() => setActiveTab("seller")}
          className={`px-4 py-2 rounded-md transition-colors ${
            activeTab === "seller"
              ? "border-b-2 border-[#d78010] text-[#d78010]"
              : "text-gray-600 hover:text-[#d78010]"
          }`}
        >
          For Sellers
        </button>
        <button
          onClick={() => setActiveTab("customer")}
          className={`px-4 py-2 rounded-md transition-colors ${
            activeTab === "customer"
              ? "border-b-2 border-[#d78010] text-[#d78010]"
              : "text-gray-600 hover:text-[#d78010]"
          }`}
        >
          For Customers
        </button>
        <button
          onClick={() => setActiveTab("partner")}
          className={`px-4 py-2 rounded-md transition-colors ${
            activeTab === "partner"
              ? "border-b-2 border-[#d78010] text-[#d78010]"
              : "text-gray-600 hover:text-[#d78010]"
          }`}
        >
          Other Partners
        </button>
      </div>
      <div className="mt-6">
        <div className="divide-y rounded-md border bg-white">
          {current.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={`${activeTab}-${index}`} className="px-4">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-medium"
                >
                  <span>{item.title}</span>
                  <span className="ml-4 select-none text-xl leading-none">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen ? (
                  <div className="pb-4 pt-0 text-md text-gray-700">
                    {item.description}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FaqSection;
