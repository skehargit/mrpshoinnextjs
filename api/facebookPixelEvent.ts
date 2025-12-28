type FacebookPixelFn = (...args: unknown[]) => void;

function getFacebookPixel(): FacebookPixelFn | undefined {
  if (typeof window === "undefined") return undefined;

  const w = window as unknown as { fbq?: FacebookPixelFn };
  return typeof w.fbq === "function" ? w.fbq : undefined;
}

export const clickedRequestDemo = () => {
  const fbq = getFacebookPixel();
  fbq?.("track", "clickedRequestDemo");
};

export const clickedBuyNow = () => {
  const fbq = getFacebookPixel();
  fbq?.("track", "clickedBuyNow");
};

export const clickedCustomerLogin = () => {
  const fbq = getFacebookPixel();
  fbq?.("track", "clickedCustomerLogin");
};

export const clickedSellerLogin = () => {
  const fbq = getFacebookPixel();
  fbq?.("track", "clickedSellerLogin");
};

export const leadFormOpened = () => {
  const fbq = getFacebookPixel();
  fbq?.("track", "leadFormOpened");
};

export const leadFormSubmited = () => {
  const fbq = getFacebookPixel();
  fbq?.("track", "leadFormSubmited");
};

// Backward compatibility with existing usage
export const offerFormSubmited = () => {
  const fbq = getFacebookPixel();
  fbq?.("track", "lead");
};

export const view30Seconds = () => {
  const fbq = getFacebookPixel();
  fbq?.("track", "30_seconds");
};

export const view60Seconds = () => {
  const fbq = getFacebookPixel();
  fbq?.("track", "60_seconds");
};