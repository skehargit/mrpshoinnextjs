"use client";

import Marquee from "./MarqueeText";
import partnerLogos from "@/components/sections/common/PartnerData";

const HorizontalScroller = () => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden  py-10">
      <Marquee className="[--duration:15s] [--gap:1.25rem]">
        {partnerLogos.map((item) => (
          <div key={item.sellerid} className="flex items-center justify-center p-2">
            <img
              src={item.logo}
              alt=""
              className="h-8 md:h-10 lg:h-14 w-auto object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-white " />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-linear-to-l from-white " />
    </div>
  );
};

export default HorizontalScroller;
