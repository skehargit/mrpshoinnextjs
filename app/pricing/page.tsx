import PricingContent from "./PricingContent";

export const revalidate = 3600; // ISR every hour

export async function generateMetadata() {
  const title = "MRP Shop Pricing Plans | WhatsApp Marketing & Loyalty Programs Pricing";
  const description = "Choose the perfect MRP Shop pricing plan for your business. Flexible pricing for WhatsApp marketing, loyalty programs, and customer engagement tools. Start free trial today.";
  const url = "https://mrpshop.in/pricing";
  const imageUrl = "/og-pricing.png";

  return {
    title,
    description,
    keywords: ["pricing plans", "subscription pricing", "WhatsApp marketing pricing", "loyalty program pricing", "business software pricing", "MRP Shop pricing"],
    authors: [{ name: "MRP Shop" }],
    creator: "MRP Shop",
    publisher: "MRP Shop",

    // OpenGraph - Facebook, LinkedIn, WhatsApp, Pinterest, Discord, Slack
    openGraph: {
      title: "MRP Shop Pricing Plans - Flexible Business Growth Solutions",
      description: "Flexible pricing plans for WhatsApp marketing, loyalty rewards, and AI-powered content. Start lean, grow fast with MRP Shop.",
      url,
      siteName: "MRP Shop",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "MRP Shop Pricing Plans",
          type: "image/png",
        },
        {
          url: "/og-pricing-square.png",
          width: 600,
          height: 600,
          alt: "MRP Shop Pricing Plans",
          type: "image/png",
        },
      ],
      locale: "en_US",
      type: "website",
      publishedTime: "2024-01-01T00:00:00.000Z",
      modifiedTime: new Date().toISOString(),
    },

    // Twitter Cards - Twitter/X
    twitter: {
      card: "summary_large_image",
      title: "MRP Shop Pricing Plans - Flexible Business Growth Solutions",
      description: "Flexible pricing plans for WhatsApp marketing, loyalty rewards, and AI-powered content. Start lean, grow fast with MRP Shop.",
      images: [imageUrl],
      creator: "@mrpshop_in",
      site: "@mrpshop_in",
    },

    // Additional social media meta tags
    other: {
      // WhatsApp specific
      "og:image:secure_url": `https://mrpshop.in${imageUrl}`,
      // LinkedIn specific
      "og:image:width": "1200",
      "og:image:height": "630",
      // Pinterest specific
      "pinterest-rich-pin": "true",
    },

    // Robots and indexing
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    // Verification and ownership
    verification: {
      google: "your-google-site-verification-code",
      yandex: "your-yandex-verification-code",
      bing: "your-bing-verification-code",
    },
  };
}

export default function PricingPage() {
  return <PricingContent />;
}
