import HomeContent from "./HomeContent";

export const revalidate = 3600; // ISR every hour

export async function generateMetadata() {
  const title = "MRP Shop - Complete Business Growth Platform | WhatsApp Marketing & Loyalty";
  const description = "Automate WhatsApp marketing, loyalty programs, and customer engagement with MRP Shop. All-in-one platform for retail businesses to boost sales and customer retention.";
  const url = "https://mrpshop.in";
  const imageUrl = "/og-home.png";

  return {
    title,
    description,
    keywords: ["business growth", "WhatsApp marketing", "loyalty programs", "customer engagement", "retail software", "MRP Shop"],
    authors: [{ name: "MRP Shop" }],
    creator: "MRP Shop",
    publisher: "MRP Shop",

    // OpenGraph - Facebook, LinkedIn, WhatsApp, Pinterest, Discord, Slack
    openGraph: {
      title: "MRP Shop - Complete Business Growth Platform",
      description: "Automate WhatsApp marketing, loyalty programs, and customer engagement. Boost sales with our all-in-one business growth platform.",
      url,
      siteName: "MRP Shop",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "MRP Shop - Business Growth Platform",
          type: "image/png",
        },
        {
          url: "/og-home-square.png",
          width: 600,
          height: 600,
          alt: "MRP Shop - Business Growth Platform",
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
      title: "MRP Shop - Complete Business Growth Platform",
      description: "Automate WhatsApp marketing, loyalty programs, and customer engagement. Boost sales with our all-in-one business growth platform.",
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

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <HomeContent />
    </main>
  );
}
