"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { offerFormSubmited } from "../../../api/facebookPixelEvent";
import { X } from "lucide-react";

interface LeadGenModalProps {
  onClose: () => void;
}

const LeadGenModal: React.FC<LeadGenModalProps> = ({ onClose }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState<{
    phone_number: string;
    restaurant_name: string;
    pos: string;
    products: string[];
    product_other: string;
    utm_campaign: string;
    utm_content: string;
    fbclid: string;
    lead_source: string;
  }>({
    phone_number: "",
    restaurant_name: "",
    pos: "",
    products: [],
    product_other: "",
    utm_campaign: "",
    utm_content: "",
    fbclid: "",
    lead_source: "",
  });
  const [leadSaved, setLeadSaved] = useState(false);
  const [optionalStep, setOptionalStep] = useState(1);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleProductsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData((prev) => {
      const set = new Set(prev.products);
      if (checked) set.add(value);
      else set.delete(value);
      return { ...prev, products: Array.from(set) };
    });
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const keys = Array.from(params.keys());
    const hasOfferForm = keys.some((key) => {
      if (!key.toLowerCase().includes("offerform")) return false;
      const v = (params.get(key) || "").toLowerCase();
      return v === "true" || v === "1";
    });
    if (hasOfferForm) {
      setFormData((prev) => ({
        ...prev,
        utm_campaign: params.get("utm_campaign") || "",
        utm_content: params.get("utm_content") || "",
        fbclid: params.get("fbclid") || "",
        lead_source: params.get("lead_source") || pathname || "",
      }));
    }
  }, [searchParams, pathname]);

  const API_URL = `https://goldbox.mrpshop.in`;

  const handleInitialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    offerFormSubmited();
    if (!/^\d{10}$/.test(formData.phone_number)) {
      toast.error("Please enter a valid 10-digit phone number.");
      return;
    }
    const payload = {
      phone_number: formData.phone_number,
      campaign_id: formData.utm_campaign,
      content_id: formData.utm_content,
      fbclid: formData.fbclid,
      lead_source: formData.lead_source,
    };
    try {
      const response = await axios.post(`${API_URL}/api/v0/lead_gen`, payload);
      console.log("Phone saved:", response.data);
      toast.success("Phone saved. Add optional details (or skip).");
      setLeadSaved(true);
      setOptionalStep(1);
    } catch (error) {
      console.error("Error:", error instanceof Error ? error.message : String(error));
      toast.error("Could not save phone. Please try again.");
    }
  };

  const handleOptionalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const selectedProducts = formData.products
      .filter((p) => p !== "Other")
      .concat(formData.product_other ? [formData.product_other] : []);
    const payload = {
      phone_number: formData.phone_number,
      business_name: formData.restaurant_name,
      pos: formData.pos,
      products: selectedProducts.join(", "),
      product_other: formData.product_other,
      campaign_id: formData.utm_campaign,
      content_id: formData.utm_content,
      fbclid: formData.fbclid,
      lead_source: formData.lead_source,
    };
    try {
      const response = await axios.post(`${API_URL}/api/v0/lead_gen`, payload);
      console.log("Details submitted:", response.data);
      toast.success("Details submitted successfully!");
      try {
        if (typeof window !== "undefined") {
          if (typeof window.gtag === "function") {
            window.gtag("event", "conversion", {
              send_to: "AW-17589109814/HL7KCKn03acbELaIksNB",
              value: 1.0,
              currency: "INR",
            });
          } else if (Array.isArray(window.dataLayer)) {
            window.dataLayer.push({
              event: "conversion",
              send_to: "AW-17589109814/HL7KCKn03acbELaIksNB",
              value: 1.0,
              currency: "INR",
            });
          }
        }
      } catch (gtagErr) {
        console.warn("Failed to fire Google Ads conversion event:", gtagErr);
      }
      setTimeout(() => {
        router.push("/formsubmited/thanks");
      }, 2000);
      onClose();
    } catch (error) {
      console.error("Error:", error instanceof Error ? error.message : String(error));
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl max-w-[500px] w-[90vw] p-4 flex flex-col items-center relative">
      <div className="flex justify-between w-full pb-2">
        <div className="font-bold uppercase text-gray-400 w-full flex-1 text-xs">offer form</div>
        <button
        type="button"
        onClick={onClose}
        className="flex h-6 w-6 items-center justify-center border border-yellow-500 text-gray-700 hover:bg-gray-100 rounded-full shadow-sm hover:shadow focus:outline-none"
        aria-label="Close"
      >
        <X className="h-4 w-4"/>
      </button>
      </div>
      <div className="w-full">
        <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center text-gray-800">
          Share your details today to get{" "}
          <span className="text-yellow-500 font-extrabold">50% OFF</span> your
          first month and a free demo account.
          <br />
          <span className="text-gray-600 text-sm mt-2 block">
            Our team will contact you shortly!
          </span>
        </h2>
        {!leadSaved ? (
          <form onSubmit={handleInitialSubmit} className="space-y-6">
            <div className="relative">
              <label
                htmlFor="phone_number"
                className="absolute -top-3 left-4 bg-linear-to-r from-white to-gray-100 rounded-full px-2 text-sm font-medium text-gray-700"
              >
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="phone_number"
                name="phone_number"
                value={formData.phone_number}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d{0,10}$/.test(value)) {
                    handleChange(e);
                  }
                }}
                onBlur={(e) => {
                  if (e.target.value.length !== 10) {
                    alert("Please enter a valid 10-digit phone number.");
                  }
                }}
                placeholder="000-000-0000"
                className="w-full pt-2 p-2 border border-zinc-400 rounded-lg focus:ring focus:ring-yellow-500 outline-none"
                required
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
              
              <button
                type="submit"
                className="px-6 py-3 bg-linear-to-r from-yellow-500 to-yellow-600 text-white font-semibold rounded-full shadow-md hover:from-yellow-600 hover:to-yellow-700 hover:shadow-lg transition-all"
              >
                Save & Continue
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-full border border-gray-300 bg-white text-gray-600 text-sm sm:text-base font-medium shadow-sm hover:bg-gray-50 hover:border-gray-400 hover:shadow-md transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleOptionalSubmit} className="space-y-6">
            {optionalStep === 1 && (
              <>
                <div className="relative">
                  <label
                    htmlFor="restaurant_name"
                    className="absolute -top-3 left-4 bg-linear-to-r from-white to-gray-100 rounded-full px-2 text-sm font-medium text-gray-700"
                  >
                    Restaurant name (optional)
                  </label>
                  <input
                    type="text"
                    id="restaurant_name"
                    name="restaurant_name"
                    value={formData.restaurant_name}
                    onChange={handleChange}
                    placeholder="name of your restaurant"
                    className="w-full pt-2 p-2 border border-zinc-400 rounded-lg focus:ring focus:ring-yellow-500 outline-none"
                  />
                </div>
                <div className="relative">
                  <label
                    htmlFor="pos"
                    className="absolute -top-3 left-4 bg-linear-to-r from-white to-gray-100 rounded-full px-2 text-sm font-medium text-gray-700"
                  >
                    Which POS are you using? (optional)
                  </label>
                  <select
                    id="pos"
                    name="pos"
                    value={formData.pos}
                    onChange={handleChange}
                    className="w-full pt-2 p-2 border border-zinc-400 rounded-lg focus:ring focus:ring-yellow-500 outline-none"
                  >
                    <option value="">Select</option>
                    <option value="Petpooja">Petpooja</option>
                    <option value="Rista">Rista</option>
                    <option value="Posist">Posist</option>
                    <option value="Limetray">Limetray</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
                <span className="block text-xs text-gray-500">
                  POS is your billing/restaurant software (for example Petpooja,
                  Rista, Posist). This helps us connect MRP Shop with your
                  current system.
                </span>
                <div className="flex flex-col lg:flex-row gap-2">
                  <button
                    type="button"
                    onClick={() => setOptionalStep(2)}
                    className="order-2 lg:order-1 w-full lg:w-1/2 px-6 py-3 rounded-full border border-gray-300 bg-white text-gray-600 text-sm sm:text-base font-medium shadow-sm hover:bg-gray-50 hover:border-gray-400 hover:shadow-md transition-all"
                  >
                    Skip
                  </button>
                  <button
                    type="button"
                    onClick={() => setOptionalStep(2)}
                    className="order-1 lg:order-2 w-full lg:w-1/2 px-6 py-3 bg-li-to-r from-yellow-500 to-yellow-600 text-white font-semibold rounded-full shadow-md hover:from-yellow-600 hover:to-yellow-700 hover:shadow-lg transition-all"
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {optionalStep === 2 && (
              <>
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-2">
                    What products do you want to use? (optional)
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      "Loyalty & Rewards Points",
                      "Whatsapp Handle",
                      "Whatsapp Promotion",
                      "Smart Followup",
                      "Smart Menu QR",
                      "Google Review Booster",
                      "Insta creator",
                      "Other",
                    ].map((opt) => (
                      <label key={opt} className="inline-flex items-center gap-2">
                        <input
                          type="checkbox"
                          value={opt}
                          checked={formData.products.includes(opt)}
                          onChange={handleProductsChange}
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                  {formData.products.includes("Other") && (
                    <div className="mt-2">
                      <label
                        htmlFor="product_other"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Other (please specify)
                      </label>
                      <input
                        type="text"
                        id="product_other"
                        name="product_other"
                        value={formData.product_other}
                        onChange={handleChange}
                        className="w-full p-2 border border-zinc-400 rounded-lg focus:ring focus:ring-yellow-500 outline-none"
                      />
                    </div>
                  )}
                </div>
                <div className="flex flex-col lg:flex-row gap-2">
                  <button
                    type="button"
                    onClick={() => setOptionalStep(1)}
                    className="order-2 lg:order-1 w-full lg:w-1/2 px-6 py-3 rounded-full border border-gray-300 bg-white text-gray-600 text-sm sm:text-base font-medium shadow-sm hover:bg-gray-50 hover:border-gray-400 hover:shadow-md transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="order-1 lg:order-2 w-full lg:w-1/2 px-6 py-3 bg-li-to-r from-yellow-500 to-yellow-600 text-white font-semibold rounded-full shadow-md hover:from-yellow-600 hover:to-yellow-700 hover:shadow-lg transition-all"
                  >
                    Submit Details
                  </button>
                </div>
              </>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default LeadGenModal;
