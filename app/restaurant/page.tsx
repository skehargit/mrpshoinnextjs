import RestaurantContent from "./RestaurantContent";

export const revalidate = 3600; // ISR every hour

export async function generateMetadata() {
  const title = "Restaurant Marketing Software | MRP Shop - WhatsApp Marketing & Loyalty";
  const description = "Boost restaurant sales with MRP Shop's WhatsApp marketing, loyalty programs, and automated customer engagement tools. Join 500+ restaurants using our platform.";
  const url = "https://mrpshop.in/restaurant";
  const imageUrl = "/og-restaurant.png";

  return {
    title,
    description,
    keywords: ["restaurant marketing", "WhatsApp marketing", "loyalty programs", "restaurant software", "customer engagement", "MRP Shop"],
    authors: [{ name: "MRP Shop" }],
    creator: "MRP Shop",
    publisher: "MRP Shop",

    // OpenGraph - Facebook, LinkedIn, WhatsApp, Pinterest, Discord, Slack
    openGraph: {
      title: "Restaurant Marketing Software - WhatsApp Marketing & Loyalty",
      description: "Automate WhatsApp marketing, build customer loyalty, and boost reviews with MRP Shop. Join 500+ restaurants growing their business.",
      url,
      siteName: "MRP Shop",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "MRP Shop - Restaurant Marketing Software",
          type: "image/png",
        },
        {
          url: "/og-restaurant-square.png",
          width: 600,
          height: 600,
          alt: "MRP Shop - Restaurant Marketing Software",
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
      title: "Restaurant Marketing Software - WhatsApp Marketing & Loyalty",
      description: "Automate WhatsApp marketing, build customer loyalty, and boost reviews with MRP Shop. Join 500+ restaurants growing their business.",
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

export default function RestaurantPage() {
  return <RestaurantContent />;
}
