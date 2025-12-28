import React from "react";
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { clickedRequestDemo, leadFormOpened } from "@/api/facebookPixelEvent";
import { useOfferTracking } from "@/context/OfferTrackingContext";

interface RequestDemoButtonProps {
  setModalOpen?: (open: boolean) => void;
  className?: string;
  buttonClassName?: string;
  label?: string;
  prefixIcon?: React.ReactNode;
}

/**
 * RequestDemoButton
 * - Reusable CTA that triggers the request demo flow.
 * - If `setModalOpen` is provided and is a function, opens the modal; otherwise navigates to /?offerForm=true.
 * - Always fires clickedRequestDemo() for analytics.
 *
 * Props:
 * - setModalOpen?: function
 * - className?: string (applied to the wrapper div)
 * - label?: string (button label, defaults to "Request Demo")
 */
const RequestDemoButton = ({
  setModalOpen,
  className = "",
  buttonClassName = "",
  label = "Request Demo",
  prefixIcon,
}: RequestDemoButtonProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { tracking } = useOfferTracking();

  // Get lead source based on current page
  const getLeadSource = () => {
    const path = pathname.toLowerCase();
    if (path === "/" || path === "/restaurant") return "restaurant_page";
    if (path === "/pricing") return "pricing_page";
    if (path.includes("/blog")) return "blog_page";
    if (path.includes("/products")) return "products_page";
    if (path.includes("/loyalty")) return "loyalty_page";
    if (path.includes("/whatsapp") || path.includes("/wp")) return "whatsapp_page";
    if (path.includes("/feedback")) return "feedback_page";
    if (path.includes("/review")) return "review_page";
    if (path.includes("/refer")) return "refer_page";
    if (path.includes("/store") || path.includes("/online")) return "online_store_page";
    if (path.includes("/vip")) return "vip_page";
    if (path.includes("/chat")) return "chat_page";
    if (path.includes("/marketing")) return "marketing_page";
    if (path.includes("/followup")) return "followup_page";
    return path.replace(/\//g, "_").replace(/^_/, "") || "home_page";
  };

  const onClick = () => {
    // Update current URL to include offerForm/offerform and tracking params (preserving existing params)
    const params = new URLSearchParams(searchParams.toString());

    if (tracking) {
      const { utm_campaign, utm_content, fbclid } = tracking;
      if (utm_campaign && !params.get("utm_campaign")) {
        params.set("utm_campaign", utm_campaign);
      }
      if (utm_content && !params.get("utm_content")) {
        params.set("utm_content", utm_content);
      }
      if (fbclid && !params.get("fbclid")) {
        params.set("fbclid", fbclid);
      }
    }

    params.set("offerForm", "true");
    params.set("offerform", "true");
    params.set("lead_source", getLeadSource());

    const targetPathname = pathname === "/" ? "/restaurant" : pathname;

    router.push(`${targetPathname}?${params.toString()}`);

    // Open modal immediately if handler is provided
    if (typeof setModalOpen === "function") setModalOpen(true);

    clickedRequestDemo();
    leadFormOpened();
  };

  return (
    <div
      onClick={onClick}
      className={`flex items-center justify-center ${className}`}
    >
      <span
        className={
          buttonClassName ||
          "cursor-pointer border border-[#C07F02] bg-linear-to-r from-[#C07F02] via-[#f2dc69] to-[#C07F02] rounded-lg text-white font-bold px-5 py-3"
        }
      >
        {prefixIcon && (
          <span className="mr-2 flex items-center justify-center">
            {prefixIcon}
          </span>
        )}
        {label}
      </span>
    </div>
  );
};

export default RequestDemoButton;
