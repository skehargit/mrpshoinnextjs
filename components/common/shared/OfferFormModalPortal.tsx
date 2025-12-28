"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";
import LeadGenModal from "../Lead/LeadGenModal";

// Watches the URL for ?offerForm=true and shows the LeadGenModal on ANY page.
// On close or backdrop click, removes the offerForm param from the current URL without redirecting to home.
const OfferFormModalPortal = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const hasOfferForm = useMemo(() => {
    const params = new URLSearchParams(searchParams.toString());
    // be tolerant to cases where param may be 'OfferForm' etc.
    const keys = Array.from(params.keys());
    return keys.some((k) => {
      if (!k.toLowerCase().includes("offerform")) return false;
      const v = (params.get(k) || "").toLowerCase();
      // Treat bare ?offerform (empty string) as false; only truthy values trigger modal
      return v === "true" || v === "1";
    });
  }, [searchParams]);

  const [isOpen, setIsOpen] = useState(hasOfferForm);

  useEffect(() => {
    setIsOpen(hasOfferForm);
  }, [hasOfferForm]);

  const removeParamAndStay = () => {
    const params = new URLSearchParams(searchParams.toString());
    // remove any key that includes offerform (case-insensitive)
    for (const key of Array.from(params.keys())) {
      if (key.toLowerCase().includes("offerform")) {
        params.delete(key);
      }
    }
    const newUrl = `${pathname}${params.toString() ? `?${params.toString()}` : ''}`;
    router.replace(newUrl);
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={() => {
        setIsOpen(false);
        removeParamAndStay();
      }}
      className="fixed top-0 left-0 h-screen w-screen bg-black/50 z-50 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="h-fit w-fit"
      >
        <LeadGenModal
          onClose={() => {
            setIsOpen(false);
            removeParamAndStay();
          }}
        />
      </div>
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
};

export default OfferFormModalPortal;
