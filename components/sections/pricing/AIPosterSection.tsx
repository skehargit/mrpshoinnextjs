"use client";

import { useMemo, useState } from "react";
import { IoCheckmark } from "react-icons/io5";
import { useRouter } from "next/navigation";

const features = [
  "Learns your brand DNA from social profiles",
  "Generates on-brand visuals in seconds",
  "Studio-quality marketing assets",
  "Unlimited style variations",
  "Perfect for offers, announcements, and more",
  "Download in high-resolution formats",
];

type PricingCardProps = {
  currency: string;
};

const PricingCard = ({ currency }: PricingCardProps) => (
  <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 w-full max-w-xs">
    <h3 className="text-xl font-semibold text-gray-900">Your Brand, Instantly Amplified</h3>
    <p className="text-2xl font-bold text-gray-900 mt-2">
      30 Credits <span className="text-sm text-gray-500">/ per image</span>
    </p>
    <ul className="mt-4 space-y-3 text-gray-700">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center gap-2">
          <IoCheckmark className="text-green-500 text-lg" />
          {feature}
        </li>
      ))}
    </ul>
    <p className="text-gray-500 text-sm mt-6 border-t pt-4">
      Our AI analyzes your social media to learn your unique brand DNA, then generates stunning, professional visuals that feel authentic to your business.
    </p>
  </div>
);

type ImagePreviewModalProps = {
  image: string | null;
  onClose: () => void;
};

const ImagePreviewModal = ({ image, onClose }: ImagePreviewModalProps) => {
  if (!image) return null;
  
  return (
    <div 
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div 
        className="relative max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-linear-to-r from-purple-600 to-pink-600 px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-white font-bold text-lg">On-Brand Media Content</h3>
            <p className="text-white/80 text-sm">Generated via our Proprietary AI - Insta Creator</p>
          </div>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/20 rounded-full"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Image */}
        <div className="p-6 bg-gray-100">
          <img 
            src={image} 
            alt="Preview" 
            className="w-full h-auto max-h-[70vh] object-contain rounded-lg shadow-lg"
          />
        </div>
        
        {/* Footer */}
        <div className="bg-white px-6 py-4 border-t flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">✨</span>
            <div>
              <p className="font-semibold text-gray-900">Studio-Quality Output</p>
              <p className="text-gray-500 text-sm">High-resolution, ready for social media</p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">AI Generated</span>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">On-Brand</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const PosterGrid = () => {
  // Use existing images from public folder
  const images = [
    "/images/insta-creator/instagram-creator-analytics-dashboard.png",
    "/images/insta-creator/instagram-creator-audience-engagement.png",
    "/images/insta-creator/instagram-creator-brand-partnership.png",
    "/images/insta-creator/instagram-creator-content-marketing.png",
    "/images/insta-creator/instagram-creator-content-strategy.png",
    "/images/insta-creator/instagram-creator-marketing-campaign.png",
    "/images/insta-creator/instagram-creator-revenue-growth.png",
    "/images/insta-creator/instagram-creator-social-media-growth.png",
  ];

  // Randomly select 4 images every refresh
  const selectedImages = useMemo(() => {
    const shuffled = [...images].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 4);
  }, []);

  const [loadedImages, setLoadedImages] = useState<boolean[]>(new Array(4).fill(false));
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => {
      const newLoaded = [...prev];
      newLoaded[index] = true;
      return newLoaded;
    });
  };

  return (
    <>
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
        <div className="flex items-center gap-2 mb-3 px-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <span className="text-white/70 text-sm font-medium ml-2">Sample Creations</span>
        </div>
        <div className="grid grid-cols-2 gap-3 w-80">
          {selectedImages.map((src, index) => (
            <div
              key={index}
              className="rounded-lg overflow-hidden shadow-lg relative group cursor-pointer"
              onClick={() => setPreviewImage(src)}
            >
              {!loadedImages[index] && (
                <div className="absolute inset-0 bg-white/20 animate-pulse rounded-lg"></div>
              )}
              <img
                src={src}
                alt={`Poster ${index + 1}`}
                className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
                  loadedImages[index] ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => handleImageLoad(index)}
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                  <div className="bg-white rounded-full p-3 shadow-lg">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-white/60 text-xs text-center mt-3">Click to preview</p>
      </div>
      
      {/* Preview Modal */}
      <ImagePreviewModal image={previewImage} onClose={() => setPreviewImage(null)} />
    </>
  );
};

const CallToAction = () => {
  const router = useRouter();
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 w-full text-center border border-gray-200 mt-8">
      <h3 className="text-xl font-semibold text-gray-900">
        Try Before You Buy
      </h3>
      <p className="text-gray-600 mt-2 text-sm md:text-base">
        Generate your first poster for free and see the quality for yourself.
        Each additional poster is just ₹10, charged to your account balance.
      </p>
      <button
        onClick={() => router.push("/dashboard/buzz/create/image-with-ai?forfree=true")}
        className="mt-4 bg-linear-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:opacity-90 transition font-medium text-sm md:text-base"
      >
        Create Free Sample Poster
      </button>
    </div>
  );
};

type AIPosterGeneratorProps = {
  currency: string;
};

const AIPosterGenerator = ({ currency }: AIPosterGeneratorProps) => {
  // Use an existing image as background
  const bgImage = "/images/insta-creator/instagram-creator-content-marketing.png";

  return (
    <div className="relative w-full overflow-hidden rounded-2xl mx-4 my-8">
      {/* Background Image Layer */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(6px)',
          transform: 'scale(1.05)',
        }}
      ></div>

      {/* Warm Overlay Layer for readability */}
      <div className="absolute inset-0 z-10 bg-linear-to-br from-amber-900/60 via-orange-900/50 to-yellow-900/60"></div>

      {/* Content Layer */}
      <div className="relative z-20 flex flex-col items-center justify-center py-12 px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white text-center drop-shadow-lg">
          Insta Creator
        </h2>
        <p className="text-amber-100 text-center mt-2 max-w-xl">
          AI that learns your brand DNA and creates stunning marketing visuals in seconds
        </p>
        <div className="flex flex-col lg:flex-row gap-8 mt-8 items-center">
          <PricingCard currency={currency} />
          <PosterGrid />
        </div>
        <CallToAction />
      </div>
    </div>
  );
};

export default AIPosterGenerator;
