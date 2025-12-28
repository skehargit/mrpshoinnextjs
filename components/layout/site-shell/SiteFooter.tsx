import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="text-gray-900 mt-6 bg-white">
      {/* Top section */}
      <div className="w-full max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand/Badge */}
          <div className="space-y-2">
            <p className="font-semibold text-sm text-gray-600">GST: 08BLAPG3197A1ZH</p>
          </div>

          {/* Seller Features */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#986500] mb-4">Seller Features</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/loyalty-program-and-cashback-software-for-retail" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
                  Loyalty & Cashback
                </Link>
              </li>
              <li>
                <Link href="/whatsapp-auto-followup-reminders-for-customers" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
                  Auto Followup
                </Link>
              </li>
              <li>
                <Link href="/vip-membership-loyalty-and-rewards-program" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
                  VIP Membership
                </Link>
              </li>
              <li>
                <Link href="/best-whatsapp-marketing-tool-india-for-small-businesses" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
                  WhatsApp Marketing
                </Link>
              </li>
              <li>
                <Link href="/refer-and-earn-customer-referral-program" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
                  Refer & Earn
                </Link>
              </li>
              <li>
                <Link href="/review-and-earn-customer-rewards-program" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
                  Review & Earn
                </Link>
              </li>
              <li>
                <Link href="/feedback-magic-smart-review-link-generator" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
                  Google Review Booster
                </Link>
              </li>
              <li>
                <Link href="/online-website-and-webstore-builder-for-brands" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
                  Online Store
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#986500] mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">Vision</Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">Pricing</Link>
              </li>
              <li>
                <Link href="/blogs" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">Blog</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#986500] mb-4">Say Hello</h3>
            <ul className="space-y-2">
              <li>
                <a
                  className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 hover:underline underline-offset-2 transition-colors"
                  href="mailto:contact@mrpshop.in"
                  aria-label="Send email to contact@mrpshop.in"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 6h16v12H4V6Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="m4 7 8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>contact@mrpshop.in</span>
                </a>
              </li>
              <li>
                <a
                  className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 hover:underline underline-offset-2 transition-colors"
                  href="tel:+917878395226"
                  aria-label="Call +91 7878395226"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path
                      d="M8.4 3.6c.7-1 2.1-1.2 3.1-.4l1.7 1.2c.9.6 1.2 1.8.7 2.8l-.9 1.8c-.2.4-.2.8 0 1.2.8 1.6 2.1 3 3.7 3.7.4.2.8.2 1.2 0l1.8-.9c1-.5 2.2-.2 2.8.7l1.2 1.7c.8 1 .6 2.4-.4 3.1-1.1.8-2.4 1.1-3.7.9-7.4-1.1-13.3-7-14.4-14.4-.2-1.3.1-2.6.9-3.7Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>+91 7878395226</span>
                </a>
              </li>
              <li>
                <p className="text-sm text-gray-600">
                  Wish Cowork, 115-116, Jan Path, Block D, <br /> Nirman Nagar, Brijlalpura, Jaipur, Rajasthan 302019
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t">
        <div className="w-full max-w-7xl mx-auto px-6 py-2 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">© 2024 Blackpearl Enterprises. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
              Refund & Cancellation
            </Link>
            <Link href="/terms-and-conditions" className="text-sm text-gray-600 hover:text-gray-900 hover:underline underline-offset-2 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
