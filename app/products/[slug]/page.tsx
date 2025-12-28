import { notFound } from "next/navigation";

// Map slugs to their actual page components
const productPages = {
  "ai-marketing": () => import("../ai-marketing/page").then(mod => mod.default),
  "loyalty-retail": () => import("../loyalty-retail/page").then(mod => mod.default),
  "referral-program": () => import("../referral-program/page").then(mod => mod.default),
  "review-generator": () => import("../review-generator/page").then(mod => mod.default),
  "review-rewards": () => import("../review-rewards/page").then(mod => mod.default),
  "vip-loyalty": () => import("../vip-loyalty/page").then(mod => mod.default),
  "website-builder": () => import("../website-builder/page").then(mod => mod.default),
  "whatsapp-followup": () => import("../whatsapp-followup/page").then(mod => mod.default),
  "whatsapp-marketing": () => import("../whatsapp-marketing/page").then(mod => mod.default),
  "whatsapp-support": () => import("../whatsapp-support/page").then(mod => mod.default),
  "smarqr": () => import("../smarqr/page").then(mod => mod.default),
};

export async function generateStaticParams() {
  return Object.keys(productPages).map((slug) => ({
    slug,
  }));
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  
  if (!(slug in productPages)) {
    notFound();
  }

  const ProductComponent = await productPages[slug as keyof typeof productPages]();
  
  return <ProductComponent />;
}
