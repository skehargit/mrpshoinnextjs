import Link from "next/link";
import { HeartHandshake} from "lucide-react";
import { SiTrustpilot } from "react-icons/si";
import { FaWhatsapp, FaStore } from "react-icons/fa";
import { MdOutlineReviews } from "react-icons/md";
import { GiCash } from "react-icons/gi";
import { CiFacebook } from "react-icons/ci";
import { GrAnnounce, GrChatOption } from "react-icons/gr";
import { RiVipDiamondLine } from "react-icons/ri";

const products = [
  {
    title: "Loyalty Program & Cashback",
    href: "/products/loyalty-retail",
    icon: <HeartHandshake className="text-yellow-600 w-6 h-6" />,
    description: "Reward repeat customers with cashback and loyalty points to increase retention.",
  },
  {
    title: "Branded Whatsapp Handle",
    href: "/products/whatsapp-marketing",
    icon: <SiTrustpilot className="text-yellow-600 w-6 h-6" />,
    description: "Get a verified WhatsApp business identity to build trust and engage directly.",
  },
  {
    title: "Auto Follow-up on WhatsApp",
    href: "/products/whatsapp-followup",
    icon: <FaWhatsapp className="text-yellow-600 w-6 h-6" />,
    description: "Send automatic reminders and follow-ups to customers for better engagement.",
  },
  {
    title: "Review and Earn",
    href: "/products/review-rewards",
    icon: <MdOutlineReviews className="text-yellow-600 w-6 h-6" />,
    description: "Encourage customers to leave reviews and reward them with offers or points.",
  },
  {
    title: "Refer and Earn",
    href: "/products/referral-program",
    icon: <GiCash className="text-yellow-600 w-6 h-6" />,
    description: "Boost customer growth with a referral program that rewards both sides.",
  },
  {
    title: "Feedback & Magic Review Link",
    href: "/products/review-generator",
    icon: <CiFacebook className="text-yellow-600 w-6 h-6" />,
    description: "Collect quick feedback with smart links that make it easy for customers to review.",
  },
  {
    title: "Digital Marketing Agent",
    href: "/products/ai-marketing",
    icon: <GrAnnounce className="text-yellow-600 w-6 h-6" />,
    description: "Automate your promotions and campaigns with an AI-powered marketing assistant.",
  },
  {
    title: "Chat with Customers",
    href: "/products/whatsapp-support",
    icon: <GrChatOption className="text-yellow-600 w-6 h-6" />,
    description: "Engage in real-time conversations with your customers to resolve queries instantly.",
  },
  {
    title: "Online Website & Webstore",
    href: "/products/website-builder",
    icon: <FaStore className="text-yellow-600 w-6 h-6" />,
    description: "Launch your branded online store to showcase and sell your products 24/7.",
  },
  {
    title: "VIP Membership",
    href: "/products/vip-loyalty",
    icon: <RiVipDiamondLine className="text-yellow-600 w-6 h-6" />,
    description: "Offer exclusive benefits to premium customers with a VIP membership plan.",
  },
];

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight mb-4">All Products</h1>
      <p className="text-zinc-600  mb-8 max-w-2xl">
        Complete overview of all MRP tools and solutions to grow your business.
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <section key={product.title} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="shrink-0 rounded-full bg-yellow-100 p-2 flex items-center justify-center">
                {product.icon}
              </div>
              <h2 className="text-lg font-semibold">{product.title}</h2>
            </div>
            <p className="text-sm text-zinc-600 mb-4">
              {product.description}
            </p>
            <Link
              href={product.href}
              className="text-sm font-medium text-zinc-900 underline underline-offset-4 hover:text-yellow-600 transition-colors"
            >
              Learn more →
            </Link>
          </section>
        ))}
      </div>
    </main>
  );
}
