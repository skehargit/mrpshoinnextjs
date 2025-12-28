"use client";

import  { useEffect, useState, Suspense } from "react";
import OfferFormModalPortal from "@/components/common/shared/OfferFormModalPortal";
import LeadGenModal from "@/components/common/Lead/LeadGenModal";
import { Toaster } from "react-hot-toast";
import TestimonialVideo from "@/components/common/shared/TestimonialVideo";

import res2 from "./assets/restaurant-owner-ritik-sharma-surat.png";
import res3 from "./assets/restaurant-owner-vaibhav-mahajan-mumbai.png";
import res4 from "./assets/restaurant-owner-nitin-yadav-goa.png";
import res5 from "./assets/restaurant-owner-arjun-malhotra-hyderabad.png";
import res6 from "./assets/restaurant-owner-vikram-mehta-mumbai.png";
import res7 from "./assets/restaurant-owner-suresh-trivedi-delhi.png";
import res8 from "./assets/restaurant-owner-rohan-patel-bangalore.png";
import restaurantbg from "./assets/restaurantbg.jpg";
import { HeartHandshake } from "lucide-react";
import { SiTrustpilot } from "react-icons/si";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineReviews } from "react-icons/md";
import { GiCash } from "react-icons/gi";
import { FaRegCirclePlay } from "react-icons/fa6";
import { CiFacebook } from "react-icons/ci";
import { InfiniteMovingCards } from "@/components/base/infinite-moving-cards";

const ownerTestimonials = [
  {
    quote: "2x Google reviews in 3 months.",
    name: "Ritik Sharma",
    title: "Unvind Cafe — Surat",
    img: res2.src,
  },
  {
    quote: "3x followers on Instagram with consistent content.",
    name: "Vaibhav Mahajan",
    title: "Coffee @ — Mumbai",
    img: res3.src,
  },
  {
    quote: "Avg 15 repeat customers daily from loyalty offers.",
    name: "Nitin Yadav",
    title: "Neem Under Tree — Goa",
    img: res4.src,
  },
  {
    quote: "45% customers return within 30 days using MRP campaigns.",
    name: "Arjun Malhotra",
    title: "The Roastery Coffee House — Hyderabad",
    img: res5.src,
  },
  {
    quote: "2x increase in monthly footfall after automated promotions.",
    name: "Vikram Mehta",
    title: "The Table — Colaba, Mumbai",
    img: res6.src,
  },
  {
    quote: "Google rating improved from 76 to 1029 reviews.",
    name: "Suresh Trivedi",
    title: "United Coffee House — Connaught Place, New Delhi",
    img: res7.src,
  },
  {
    quote: "25% increase in premium bookings month-on-month.",
    name: "Rohan Patel",
    title: "Olive Bar & Kitchen — Indiranagar, Bangalore",
    img: res8.src,
  },
];

const RestaurantContent = () => {
  // Treat small screens (mobile) as fast; larger screens (desktop/laptop) as slow
  const [isMobile, setIsMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    (function () {
      const params = new URLSearchParams(window.location.search);
      const byId = (id: string) => document.getElementById(id);
      const setIf = (id: string, val: string | null) => {
        const el = byId(id) as HTMLInputElement;
        if (el) el.value = val || "";
      };
      setIf("utm_campaign", params.get("utm_campaign"));
      setIf("utm_content", params.get("utm_content"));
      setIf("fbclid", params.get("fbclid"));

      const campaign = params.get("utm_campaign") || "";
      const content = params.get("utm_content") || "";
      const fbclid = params.get("fbclid") || "";
      // Store UTM parameters if needed for form submission
// if (campaign || content || fbclid) {
//         setTracking({ utm_campaign: campaign, utm_content: content, fbclid });
//       }
      function currentPOS() {
        const sel = document.getElementById("pos_select") as HTMLSelectElement;
        if (!sel) return "";
        const v = sel.value || "";
        if (v === "Other")
          return ((document.getElementById("pos_other") as HTMLInputElement)?.value || "").trim();
        if (v === "None") return "";
        return v;
      }

      function buildWAText() {
        const phone = (byId("phone") as HTMLInputElement)?.value.trim() || "";
        const business = (byId("business") as HTMLInputElement)?.value.trim() || "";
        const pos = currentPOS();
        const interests = Array.from(
          document.querySelectorAll('input[type="checkbox"]:checked')
        )
          .map((c) => (c as HTMLInputElement).value)
          .join(", ");
        const lines = [
          "Hi MRP Shop, I want a live demo.",
          business ? `Business: ${business}` : "",
          phone ? `Phone: ${phone}` : "",
          pos ? `POS: ${pos}` : "",
          interests ? `Interested in: ${interests}` : "",
          params.toString() ? `UTM: ${params.toString()}` : "",
        ]
          .filter(Boolean)
          .join("\n");
        return encodeURIComponent(lines);
      }

      function setWAHref() {
        const msg = buildWAText();
        const waHref = `https://wa.me/919958508205?text=${msg}`;
        const a1 = document.getElementById("wa-cta") as HTMLAnchorElement;
        const a2 = document.getElementById("hero-wa") as HTMLAnchorElement;
        if (a1) a1.href = waHref;
        if (a2) a2.href = waHref;
      }

      const inputListener = () => setWAHref();
      ["phone", "business"].forEach((id) => {
        const el = byId(id);
        if (el) el.addEventListener("input", inputListener);
      });

      const posSelect = byId("pos_select") as HTMLSelectElement;
      const posOtherWrap = byId("pos_other_wrap");
      const posBtn = byId("pos_select_btn");
      const posLabel = byId("pos_select_label");
      const posMenu = document.getElementById("pos_menu");

      function updatePOS(value: string) {
        if (!posSelect) return;
        posSelect.value = value;
        if (posLabel) posLabel.textContent = value;
        if (value === "Other") posOtherWrap?.classList.remove("hidden");
        else posOtherWrap?.classList.add("hidden");
        setWAHref();
      }

      const clickOutsideHandler = (e: MouseEvent) => {
        if (!posMenu || !posBtn) return;
        if (!posMenu.contains(e.target as Node) && !posBtn.contains(e.target as Node)) {
          posMenu.classList.add("hidden");
        }
      };

      if (posBtn && posMenu) {
        posBtn.addEventListener("click", () => {
          posMenu.classList.toggle("hidden");
        });
        posMenu.querySelectorAll("li[data-pos]").forEach((li) => {
          li.addEventListener("click", () => {
            const posValue = li.getAttribute("data-pos");
            if (posValue) updatePOS(posValue);
            posMenu.classList.add("hidden");
          });
        });
        document.addEventListener("click", clickOutsideHandler);
      }

      const posOther = byId("pos_other");
      if (posOther) posOther.addEventListener("input", inputListener);
      document
        .querySelectorAll('input[type="checkbox"]')
        .forEach((cb) => cb.addEventListener("change", inputListener));

      setWAHref();

      function toast(message: string, type: "info" | "success" | "error" = "info") {
        const t = document.getElementById("toast");
        if (!t) return;
        t.textContent = message;
        t.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg ${
          type === "success"
            ? "bg-green-600"
            : type === "error"
            ? "bg-red-600"
            : "bg-blue-600"
        } text-white z-[110]`;
        t.classList.remove("hidden");
        setTimeout(() => t.classList.add("hidden"), 2500);
      }

      const form = document.getElementById("resto-lead-form");
      const submitHandler = async (e: Event) => {
        e.preventDefault();
        const phone = (byId("phone") as HTMLInputElement)?.value.trim() || "";
        if (!/^\d{10}$/.test(phone)) {
          toast("Enter a valid 10-digit phone", "error");
          return;
        }
        const payload = {
          phone_number: phone,
          business_name: (byId("business") as HTMLInputElement)?.value.trim() || "",
          pos: currentPOS(),
          products: Array.from(
            document.querySelectorAll('input[type="checkbox"]:checked')
          )
            .map((c) => (c as HTMLInputElement).value)
            .join(", "),
          campaign_id: (byId("utm_campaign") as HTMLInputElement)?.value || "",
          content_id: (byId("utm_content") as HTMLInputElement)?.value || "",
          fbclid: (byId("fbclid") as HTMLInputElement)?.value || "",
        };
        try {
          const res = await fetch(
            "https://goldbox.mrpshop.in/api/v0/lead_gen",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            }
          );
          if (res.ok) {
            toast(
              "Thanks! We will contact you on WhatsApp shortly.",
              "success"
            );
          } else {
            toast("Could not submit. Please try again.", "error");
          }
        } catch (err: unknown) {
          toast("Network error. Please try again.", "error");
        }
      };

      if (form) {
        form.addEventListener("submit", submitHandler);
      }

      // Cleanup on unmount: remove listeners we attached
      return () => {
        ["phone", "business"].forEach((id) => {
          const el = byId(id);
          if (el) el.removeEventListener("input", inputListener);
        });
        if (posOther) posOther.removeEventListener("input", inputListener);
        document
          .querySelectorAll('input[type="checkbox"]')
          .forEach((cb) => cb.removeEventListener("change", inputListener));
        if (form) form.removeEventListener("submit", submitHandler);
        if (posBtn && posMenu) {
          document.removeEventListener("click", clickOutsideHandler);
        }
      };
    })();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateIsMobile = () => {
      // Treat narrower viewports as "mobile" using a media query
      // You can tweak 900px if you want a different breakpoint
      const mq = window.matchMedia("(max-width: 900px)");
      setIsMobile(mq.matches);
    };

    updateIsMobile();
    window.addEventListener("resize", updateIsMobile);

    return () => {
      window.removeEventListener("resize", updateIsMobile);
    };
  }, []);

  return (
    <div className="bg-white">
      <div>
        <Suspense fallback={<div>Loading...</div>}>
          <OfferFormModalPortal />
        </Suspense>
        <h1 className="sr-only">
          Restaurant Marketing Software | MRP Shop - WhatsApp Marketing & Loyalty
        </h1>
        <div className="relative flex items-center text-white restaurant-bg" >
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/90 text-gray-900 mb-3 px-4 py-2 shadow">
                <svg
                  className="w-4 h-4 text-black/80"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 100 12 6 6 0 000-12z" />

                  <path d="M10.2 11.3L8.6 9.7l.98-.98 1.02 1.02 2.82-2.82.98.98-3.8 3.4z" />

                  <path d="M7.5 14.5l-1.5 5 3.2-1.9L12 19l2.8-1.4 3.2 1.9-1.5-5" />
                </svg>
                Trusted by 1000+ Restaurants
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight drop-shadow">
                India's #1 Marketing Automation & Loyalty Software
              </h2>
              <p className="mt-3 text-gray-100 max-w-xl">
                Boost restaurant sales with MRP Shop's WhatsApp marketing, loyalty programs,
                and automated customer engagement tools. Join 500+ restaurants using our platform.
              </p>
            </div>
          </div>
        </div>

        <div className="py-10 sm:py-12 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Explore 15+ tools for restaurant growth
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="p-4 sm:p-5 flex items-start gap-3 rounded-2xl bg-white/90 shadow-sm hover:shadow-md border border-amber-100 transition-all">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <HeartHandshake className="w-5 h-5" />
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                  Loyalty Reward Programs
                </h3>
              </div>
              <div className="p-4 sm:p-5 flex items-start gap-3 rounded-2xl bg-white/90 shadow-sm hover:shadow-md border border-amber-100 transition-all">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <SiTrustpilot className="w-5 h-5" />
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                  WhatsApp Bulk Messages
                </h3>
              </div>
              <div className="p-4 sm:p-5 flex items-start gap-3 rounded-2xl bg-white/90 shadow-sm hover:shadow-md border border-amber-100 transition-all">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <FaWhatsapp className="w-5 h-5" />
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                  Auto WhatsApp Followups and Birthday Offers
                </h3>
              </div>
              <div className="p-4 sm:p-5 flex items-start gap-3 rounded-2xl bg-white/90 shadow-sm hover:shadow-md border border-amber-100 transition-all">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <MdOutlineReviews className="w-5 h-5" />
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                  Google Review Booster
                </h3>
              </div>
              <div className="p-4 sm:p-5 flex items-start gap-3 rounded-2xl bg-white/90 shadow-sm hover:shadow-md border border-amber-100 transition-all">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <GiCash className="w-5 h-5" />
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                  Automated Instagram Management
                </h3>
              </div>
              <div className="p-4 sm:p-5 flex items-start gap-3 rounded-2xl bg-white/90 shadow-sm hover:shadow-md border border-amber-100 transition-all">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <CiFacebook className="w-5 h-5" />
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                  And 10+ Other Tools for Restaurant
                </h3>
              </div>
            </div>
            <div className="text-center mt-10 w-full flex justify-center">
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn btn-anim cursor-pointer bg-black text-white font-bold px-6 py-3 rounded-lg hover:bg-gray-900 transition-colors"
              >
                Try out 15+ amazing tools
              </button>
            </div>
          </div>
        </div>

        <TestimonialVideo
          title="Restaurant Success Stories"
          description="Hear from restaurant owners who transformed their business with MRP Shop."
        />

        <div className="py-8 sm:py-10 bg-linear-gradient-to-b from-white via-amber-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 text-center rounded-2xl bg-white/90 shadow-sm border border-amber-100">
                <div className="mx-auto mb-3 w-11 h-11 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M13 2v2h4v2h2v4h2v2h-2v4h-2v2h-4v2h-2v-2H7v-2H5v-4H3v-2h2V6h2V4h4V2h2z" />
                  </svg>
                </div>
                <div className="text-base sm:text-lg font-semibold text-gray-900">
                  Setup in just 10 mins
                </div>
              </div>
              <div className="p-5 text-center rounded-2xl bg-white/90 shadow-sm border border-amber-100">
                <div className="mx-auto mb-3 w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M2 5h20v14H2V5zm4 2v10h12V7H6zm1 11h10l2 2H5l2-2z" />
                  </svg>
                </div>
                <div className="text-base sm:text-lg font-semibold text-gray-900">
                  24/7 WhatsApp & call support
                </div>
              </div>
              <div className="p-5 text-center rounded-2xl bg-white/90 shadow-sm border border-amber-100">
                <div className="mx-auto mb-3 w-11 h-11 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2l3 7h7l-5.5 4 2.5 7-7-4-7 4 2.5-7L2 9h7l3-7zm0 7l-1.8 4H6l3.2 2-1.2 3.4L12 16l4 2.4L14.8 15 18 13h-4.2L12 9z" />
                  </svg>
                </div>
                <div className="text-base sm:text-lg font-semibold text-gray-900">
                  1 month Free Trial
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Owners carousel (Static testimonials) --> */}
        <div className="pt-4 pb-10 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-bold mb-4 text-center">
              Trusted by restaurant owners across India
            </h3>
            <div className="mt-8">
              <InfiniteMovingCards
                items={ownerTestimonials}
                direction="left"
                speed="normal"
                pauseOnHover={true}
                className=""
              />
            </div>
          </div>
        </div>

        {/* <!-- Gandhi quote --> */}
        <div className="py-12 bg-white pb-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex flex-col items-center gap-4 text-gray-800">
              <img
                src="/mahatma-gandhi-quote.jpg"
                alt="Mahatma Gandhi - Inspiration for business ethics"
                className="w-16 h-16 rounded-full object-cover"
              />
              <blockquote className="italic text-4xl max-w-3xl">
                "The future depends on what you do today."{" "}
              </blockquote>
              <span className="text-lg font-medium">— Mahatma Gandhi</span>
              {/* <!-- Old style button kept for reference
        <button type="button" data-open-modal data-lead-source="restaurant_gandhi_quote" className="inline-flex items-center justify-center bg-red-700 hover:bg-red-800 text-white font-bold py-3 px-7 rounded-full shadow-lg transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 ease-out mt-4 md:mt-0">
          <span className="text-2xl">Get Free Demo Now</span>
        </button> --> */}
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn btn-anim cursor-pointer bg-black text-white font-bold px-6 py-3 rounded-lg hover:bg-gray-900 transition-colors"
                >
                  Take Demo Today
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTAs: Live Demo + WhatsApp Chat */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-3">
        {/* <RequestDemoButton
          label="Live Demo"
          className="flex items-center gap-2 bg-[#FF0000] px-4 rounded-full shadow-lg shadow-red-500/40 hover:bg-[#CC0000]"
          buttonClassName="cursor-pointer inline-flex items-center gap-2 bg-none text-white font-semibold px-0 py-2 rounded-full transition-all duration-200 text-sm"
          prefixIcon={<FaRegCirclePlay className="text-3xl text-white bg-none p-1" />}
        /> */}
        <a
          href="https://wa.me/919958508205?text=Hi%2C%20I%20am%20a%20new%20user%20and%20would%20like%20to%20request%20a%20live%20demo%20for%20MRP%20Shop%20products."
          target="_blank"
          rel="noreferrer"
        >
          <button
            type="button"
            className="relative bg-green-500 text-white w-14 h-14 rounded-full flex justify-center items-center shadow-lg hover:bg-green-600 transition-all duration-300 ease-out group z-50 hover:scale-105 active:scale-95"
            aria-label="Chat on WhatsApp"
          >
            <svg
              viewBox="0 0 16 16"
              className="w-7 h-7"
              fill="currentColor"
              height="24"
              width="24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
            </svg>

            <span className="absolute inset-0 rounded-full border-4 border-white/30 scale-100 animate-pulse" />

            <div className="absolute right-full mr-3 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
              <div className="bg-gray-800 text-white text-sm px-3 py-1 rounded shadow-lg">
                Do you need help?
              </div>
              <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 rotate-45 w-2 h-2 bg-gray-800" />
            </div>
          </button>
        </a>
      </div>
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed top-0 left-0 h-screen w-screen bg-black/50 z-50 flex items-center justify-center"
        >
          <div onClick={(e) => e.stopPropagation()} className="h-fit w-fit">
            <LeadGenModal onClose={() => setIsModalOpen(false)} />
          </div>
          <Toaster position="top-right" reverseOrder={false} />
        </div>
      )}
    </div>
  );
};

export default RestaurantContent;
