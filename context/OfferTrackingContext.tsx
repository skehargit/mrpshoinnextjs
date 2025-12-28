"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';

interface TrackingData {
  utm_campaign?: string;
  utm_content?: string;
  fbclid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_term?: string;
}

interface OfferTrackingContextType {
  tracking: TrackingData | null;
  setTracking: (tracking: TrackingData | null) => void;
}

const OfferTrackingContext = createContext<OfferTrackingContextType | undefined>(undefined);

export const useOfferTracking = () => {
  const context = useContext(OfferTrackingContext);
  if (context === undefined) {
    throw new Error('useOfferTracking must be used within an OfferTrackingProvider');
  }
  return context;
};

interface OfferTrackingProviderProps {
  children: React.ReactNode;
}

export const OfferTrackingProvider: React.FC<OfferTrackingProviderProps> = ({ children }) => {
  const [tracking, setTracking] = useState<TrackingData | null>(null);

  useEffect(() => {
    // Extract tracking parameters from URL on mount
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      
      const trackingData: TrackingData = {};
      
      // Extract common tracking parameters
      const params = ['utm_campaign', 'utm_content', 'fbclid', 'utm_source', 'utm_medium', 'utm_term'];
      params.forEach(param => {
        const value = urlParams.get(param);
        if (value) {
          trackingData[param as keyof TrackingData] = value;
        }
      });

      // Only set tracking if we have actual data
      if (Object.keys(trackingData).length > 0) {
        setTracking(trackingData);
      }
    }
  }, []);

  const value = {
    tracking,
    setTracking,
  };

  return (
    <OfferTrackingContext.Provider value={value}>
      {children}
    </OfferTrackingContext.Provider>
  );
};
