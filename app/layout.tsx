import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-shell/SiteHeader";
import { SiteFooter } from "@/components/layout/site-shell/SiteFooter";
import { OfferTrackingProvider } from "@/context/OfferTrackingContext";
import FloatingButtons from "@/components/common/shared/FloatingButtons";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MRP Shop - Complete Business Growth Platform",
  description: "Automate WhatsApp marketing, loyalty programs, and customer engagement with MRP Shop. All-in-one platform for retail businesses to boost sales and customer retention.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Meta Pixel (Facebook) - For conversion tracking and retargeting */}
        {/* Tracks user interactions and conversions for Facebook ad campaigns */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !(function (f, b, e, v, n, t, s) {
                if (f.fbq) return;
                n = f.fbq = function () {
                  n.callMethod
                    ? n.callMethod.apply(n, arguments)
                    : n.queue.push(arguments);
                };
                if (!f._fbq) f._fbq = n;
                n.push = n;
                n.loaded = !0;
                n.version = "2.0";
                n.queue = [];
                t = b.createElement(e);
                t.async = !0;
                t.src = v;
                s = b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t, s);
              })(
                window,
                document,
                "script",
                "https://connect.facebook.net/en_US/fbevents.js"
              );
              fbq("init", "706765565473431");
              fbq("track", "PageView");
            `,
          }}
        />
        {/* Fallback for users with JavaScript disabled */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<img height="1" width="1" style="display: none" src="https://www.facebook.com/tr?id=706765565473431&ev=PageView&noscript=1" />`,
          }}
        />
        {/* End Meta Pixel Code */}

        {/* Google Tag Manager - Container for various Google marketing tags */}
        {/* Manages tracking scripts, analytics, and marketing pixels in one place */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TKXMNWZ4" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        {/* End Google Tag Manager noscript fallback */}

        {/* Google Analytics (gtag.js) - First Google Ads Conversion Tracking */}
        {/* ID: AW-17670546545 - Tracks conversions and user behavior for Google Ads */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17670546545"
        />

        {/* Microsoft Clarity - Heatmaps and session recording */}
        {/* Provides insights into user behavior and website usability */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              (function (c, l, a, r, i, t, y) {
                c[a] =
                  c[a] ||
                  function () {
                    (c[a].q = c[a].q || []).push(arguments);
                  };
                t = l.createElement(r);
                t.async = 1;
                t.src = "https://www.clarity.ms/tag/" + i;
                y = l.getElementsByTagName(r)[0];
                y.parentNode.insertBefore(t, y);
              })(window, document, "clarity", "script", "u5lmgqdghj");
            `,
          }}
        />

        {/* Google Analytics configuration for first tracking ID */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag() {
                dataLayer.push(arguments);
              }
              gtag("js", new Date());
              gtag("config", "AW-17670546545");
            `,
          }}
        />
        {/* End Google Analytics - AW-17670546545 */}

        {/* Google Analytics (gtag.js) - Second Google Ads Conversion Tracking */}
        {/* ID: AW-17589109814 - Additional conversion tracking for different campaigns */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17589109814"
        />
        {/* Google Analytics configuration for second tracking ID */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag() {
                dataLayer.push(arguments);
              }
              gtag("js", new Date());
              gtag("config", "AW-17589109814");
            `,
          }}
        />
        {/* End Google Analytics */}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <OfferTrackingProvider>
          <div className="flex min-h-screen flex-col  text-zinc-900 bg-white">
            <SiteHeader />
            <main className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <FloatingButtons />
          </div>
        </OfferTrackingProvider>
      </body>
    </html>
  );
}
