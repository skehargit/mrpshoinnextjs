"use client";

import {
  LiHTMLAttributes,
  ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/base/navigation-menu";
import { leadFormOpened } from "@/api/facebookPixelEvent";
import { Menu, X, HeartHandshake } from "lucide-react";
import { SiTrustpilot } from "react-icons/si";
import { FaWhatsapp, FaStore } from "react-icons/fa";
import { MdOutlineReviews } from "react-icons/md";
import { GiCash } from "react-icons/gi";
import { CiFacebook } from "react-icons/ci";
import { GrAnnounce, GrChatOption } from "react-icons/gr";
import { RiVipDiamondLine } from "react-icons/ri";

type Product = {
  title: string;
  href: string;
  icon: ReactNode;
  description: string;
};

const products: Product[] = [
  {
    title: "Loyalty Program & Cashback",
    href: "/products/loyalty-retail",
    icon: <HeartHandshake className="text-yellow-600 w-6 h-6" />,
    description:
      "Reward repeat customers with cashback and loyalty points to increase retention.",
  },
  {
    title: "Branded Whatsapp Handle",
    href: "/products/whatsapp-marketing",
    icon: <SiTrustpilot className="text-yellow-600 w-6 h-6" />,
    description:
      "Get a verified WhatsApp business identity to build trust and engage directly.",
  },
  {
    title: "Auto Follow-up on WhatsApp",
    href: "/products/whatsapp-followup",
    icon: <FaWhatsapp className="text-yellow-600 w-6 h-6" />,
    description:
      "Send automatic reminders and follow-ups to customers for better engagement.",
  },
  {
    title: "Review and Earn",
    href: "/products/review-rewards",
    icon: <MdOutlineReviews className="text-yellow-600 w-6 h-6" />,
    description:
      "Encourage customers to leave reviews and reward them with offers or points.",
  },
  {
    title: "Refer and Earn",
    href: "/products/referral-program",
    icon: <GiCash className="text-yellow-600 w-6 h-6" />,
    description:
      "Boost customer growth with a referral program that rewards both sides.",
  },
  {
    title: "Feedback & Magic Review Link",
    href: "/products/review-generator",
    icon: <CiFacebook className="text-yellow-600 w-6 h-6" />,
    description:
      "Collect quick feedback with smart links that make it easy for customers to review.",
  },
  {
    title: "Digital Marketing Agent",
    href: "/products/ai-marketing",
    icon: <GrAnnounce className="text-yellow-600 w-6 h-6" />,
    description:
      "Automate your promotions and campaigns with an AI-powered marketing assistant.",
  },
  {
    title: "Chat with Customers",
    href: "/products/whatsapp-support",
    icon: <GrChatOption className="text-yellow-600 w-6 h-6" />,
    description:
      "Engage in real-time conversations with your customers to resolve queries instantly.",
  },
  {
    title: "Online Website & Webstore",
    href: "/products/website-builder",
    icon: <FaStore className="text-yellow-600 w-6 h-6" />,
    description:
      "Launch your branded online store to showcase and sell your products 24/7.",
  },
  {
    title: "VIP Membership",
    href: "/products/vip-loyalty",
    icon: <RiVipDiamondLine className="text-yellow-600 w-6 h-6" />,
    description:
      "Offer exclusive benefits to premium customers with a VIP membership plan.",
  },
];

interface ListItemProps extends LiHTMLAttributes<HTMLLIElement> {
  title: string;
  href: string;
  icon?: ReactNode;
  children: ReactNode;
}

function ListItem({ title, children, href, icon, ...props }: ListItemProps) {
  return (
    <li {...props} className="list-none">
      <a
        href={href}
        className="group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-muted"
      >
        {icon && (
          <div className="shrink-0 rounded-full bg-yellow-100 p-2 flex items-center justify-center">
            <span className="text-yellow-600">{icon}</span>
          </div>
        )}

        <div className="flex flex-col text-left">
          <span className="text-sm font-semibold text-foreground">{title}</span>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {children}
          </p>
        </div>
      </a>
    </li>
  );
}

export function SiteHeader() {
  const router = useRouter();
  const headerRef = useRef<HTMLDivElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [headerH, setHeaderH] = useState(64);

  useLayoutEffect(() => {
    const update = () => {
      if (headerRef.current) {
        setHeaderH(headerRef.current.getBoundingClientRect().height);
      }
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div ref={headerRef} className="w-full sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto py-3 gap-3">
          <Link href="/" className="shrink-0">
            <Image
              src="/logos/mrp-header-logo.png"
              alt="MRP Logo"
              width={130}
              height={40}
              className="h-8 w-auto"
              priority
            />
          </Link>

          <div className="hidden lg:block">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/" className="font-semibold">
                      Home
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <a href="/pricing" className="font-semibold">
                      Pricing
                    </a>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <a href="/blogs" className="font-semibold">
                      Blogs
                    </a>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    onClick={() => router.push("/products")}
                  >
                    Products
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {products.map((product) => (
                        <ListItem
                          key={product.title}
                          title={product.title}
                          href={product.href}
                          icon={product.icon}
                        >
                          {product.description}
                        </ListItem>
                      ))}
                      <ListItem
                        key="all-products"
                        title="All Products"
                        href="/products"
                        icon={
                          <span className="text-yellow-600 text-lg">🧰</span>
                        }
                      >
                        See the complete list of MRP tools and solutions.
                      </ListItem>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Login</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {[
                        {
                          title: "Seller Login",
                          href: "https://seller.mrpshop.in",
                          description:
                            "Access your seller dashboard to manage products, track sales, and update your store anytime.",
                        },
                        {
                          title: "Customer Login",
                          href: "https://customer.mrpshop.in",
                          description:
                            "Log in to your customer account to browse products, place orders, and track your deliveries.",
                        },
                      ].map((item) => (
                        <ListItem
                          key={item.title}
                          title={item.title}
                          href={item.href}
                        >
                          {item.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                leadFormOpened();
                router.push("/?offerForm=true");
              }}
              className="hidden sm:inline-block font-semibold text-white rounded-md  bg-linear-to-r from-[#C07F02] via-[#e3c44d] to-[#C07F02] border border-[#C07F02] px-4 py-2 shadow-md hover:from-[#a86800] hover:via-[#d4b13a] hover:to-[#a86800] transition-colors duration-300"
            >
              Request Demo
            </button>
            <button
              className="inline-flex lg:hidden items-center justify-center rounded-md p-2 hover:bg-base-200"
              aria-label="Open menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-backdrop"
              className="fixed inset-0 z-40 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
            />
            {/* Modal */}
            <motion.div
              key="mobile-sheet"
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-50 bg-white border-t border-zinc-200 shadow-2xl overflow-hidden "
              initial={{ height: 0 }}
              animate={{ height: "100vh" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <motion.div
                className="max-w-7xl mx-auto px-4 py-4 h-full overflow-y-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut", delay: 0.12 }}
              >
                <div className="space-y-6 pb-6 bg-white">
                  <div>
                    <div className="flex justify-between items-center">
                      <div className="text-sm uppercase tracking-wide text-[#C07F02] font-semibold">
                        Products
                      </div>
                      {/* Close button */}
                      <button
                          onClick={() => setMobileOpen(false)}
                          className="inline-flex items-center justify-center rounded-md p-2 hover:bg-zinc-100"
                          aria-label="Close menu"
                        >
                          <X className="h-6 w-6" />
                        </button>
                    </div>
                    <ul className="divide-y divide-zinc-200 rounded-md border border-zinc-200 ">
                      <li>
                        <a
                          href="/products"
                          className="block px-3 py-3 hover:bg-zinc-100 "
                          onClick={() => setMobileOpen(false)}
                        >
                          <div className="font-medium">All Products</div>
                        </a>
                      </li>
                      {products
                        .slice()
                        .sort((a, b) =>
                          a.title.localeCompare(b.title, undefined, {
                            sensitivity: "base",
                          })
                        )
                        .map((p) => (
                          <li key={p.title}>
                            <a
                              href={p.href}
                              className="block px-3 py-3 hover:bg-zinc-100 "
                              onClick={() => setMobileOpen(false)}
                            >
                              <div className="font-medium">{p.title}</div>
                            </a>
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div>
                    <div className="text-sm uppercase tracking-wide text-[#C07F02] font-semibold mb-2">
                      Quick Links
                    </div>
                    <ul className="grid grid-cols-2 gap-2">
                      {[
                        { label: "Home", href: "/" },
                        { label: "Pricing", href: "/pricing" },
                        { label: "Blogs", href: "/blogs" },
                        { label: "How it Works", href: "#how-it-works" },
                        { label: "Features", href: "#mrpFeatures" },
                        {
                          label: "Seller Login",
                          href: "https://seller.mrpshop.in",
                        },
                        {
                          label: "Customer Login",
                          href: "https://customer.mrpshop.in",
                        },
                      ].map((item) => (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            className="block px-3 py-2 rounded-md border border-zinc-200 hover:bg-zinc-100 "
                            onClick={() => setMobileOpen(false)}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
