import React, { useCallback, useRef, useState } from "react";

interface TestimonialVideoProps {
  title?: string;
  description?: string;
  src?: string;
  className?: string;
}

const TestimonialVideo: React.FC<TestimonialVideoProps> = ({
  title = "Customer Review",
  description = "Hear what our customers say about their experience.",
  src = "/customer-review-video.webm",
  className = "",
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [poster, setPoster] = useState<string>("");

  const seekToStart = useCallback((el: HTMLVideoElement | null) => {
    if (!el) return;
    if (!Number.isFinite(el.duration) || el.duration <= 1) return;

    const target = Math.min(1, Math.max(0, el.duration - 0.01));
    try {
      el.currentTime = target;
    } catch (e) {
      // ignore seek errors
    }
  }, []);

  const generatePoster = useCallback(
    (el: HTMLVideoElement | null) => {
      if (!el) return;
      if (poster) return;

      const onSeeked = () => {
        const w = el.videoWidth;
        const h = el.videoHeight;
        if (!w || !h) return;

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(el, 0, 0, w, h);
        const url = canvas.toDataURL("image/jpeg", 0.85);
        if (url) setPoster(url);
      };

      el.addEventListener("seeked", onSeeked, { once: true });
      seekToStart(el);
    },
    [poster, seekToStart]
  );

  const handlePlay = useCallback(async () => {
    const el = videoRef.current;
    if (!el) return;

    if (el.readyState >= 1) {
      seekToStart(el);
    } else {
      el.addEventListener(
        "loadedmetadata",
        () => {
          seekToStart(el);
        },
        { once: true }
      );
    }

    try {
      await el.play();
      setIsPlaying(true);
    } catch (e) {
      setIsPlaying(false);
    }
  }, [seekToStart]);

  const handleToggle = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;

    if (el.paused) {
      handlePlay();
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }, [handlePlay]);

  return (
    <div className={`py-12 sm:py-16 bg-white ${className}`.trim()}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            {title}
          </h2>
          <p className="mt-2 text-gray-600">{description}</p>
        </div>

        <div className="relative w-full overflow-hidden rounded-xl shadow-xl ring-1 ring-black/5 bg-black">
          <div className="relative w-full pt-[56.25%]">
            <button
              type="button"
              onClick={handleToggle}
              className="absolute inset-0 z-10 cursor-pointer"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            />

            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full"
              controls
              preload="metadata"
              playsInline
              src={src}
              poster={poster || undefined}
              onLoadedMetadata={(e) => {
                seekToStart(e.currentTarget);
                generatePoster(e.currentTarget);
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            {!!poster && !isPlaying && (
              <img
                src={poster}
                alt=""
                className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover"
                loading="lazy"
              />
            )}

            {!isPlaying && (
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-white/90 shadow-lg ring-1 ring-black/10">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7 sm:h-9 sm:w-9 text-black"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialVideo;
