"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

interface CardItem {
  name: string;
  title: string;
  quote: string;
  img?: any;
}

export const InfiniteMovingCards = ({
  items,
  direction = "right",
  speed = "normal",
  pauseOnHover = true,
  className,
}: {
  items: CardItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);

  useEffect(() => {
    addAnimation();
  }, []);
  const [start, setStart] = useState(false);
  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }
  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards"
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse"
        );
      }
    }
  };
  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "45s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "90s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "150s");
      }
    }
  };
  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4",
          start && "animate-marquee",
          // Pause on hover only on desktop (md+), so mobile/touch keeps scrolling
          pauseOnHover && "md:hover:paused"
        )}
      >
        {items.map((item, idx) => (
          <li
            key={`${item.name}-${idx}`}
            className="group relative h-64 sm:h-72 md:h-80 w-[220px] sm:w-[260px] md:w-[280px] max-w-full shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-900 text-white shadow-md"
          >
            {/* Background image */}
            {item.img && (
              <img
                src={item.img}
                alt={item.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out md:group-hover:scale-110"
              />
            )}
            {/* Overlays */}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-black/10" />

            <blockquote className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-5">
              {/* Top: name + title */}
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wide text-amber-300">
                  {item.name}
                </span>
                <span className="text-[11px] sm:text-xs text-zinc-100/90">
                  {item.title}
                </span>
              </div>

              {/* Bottom: quote - odd index bigger, even smaller */}
              <span
                className={cn(
                  "mt-4 leading-relaxed text-zinc-50",
                  idx % 2 === 0 ? "text-xs sm:text-md" : "text-sm sm:text-lg"
                )}
              >
                {item.quote}
              </span>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
};
