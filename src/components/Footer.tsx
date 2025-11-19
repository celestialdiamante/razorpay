import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-700 border-t">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-10 gap-10">
       
          <div className="md:col-span-10 lg:col-span-4">
            <div>
              <Image
                src="/img/razorpay-icon.webp"
                alt="Razorpay Logo"
                width={120}
                height={40}
              />
            </div>
            <p className="text-sm text-slate-600 mb-4 ">
              Razorpay is the only payments solution in India that allows businesses to accept, process and disburse payments with its product suite. It gives you access to all payment modes including credit card, debit card, netbanking, UPI and popular wallets like JioMoney, Mobikwik, Airtel Money, FreeCharge, Ola Money and PayZapp.
            </p>
            
            <p className="text-sm text-slate-600 mb-4">
              RazorpayX supercharges your business banking experience, bringing effectiveness, efficiency, and excellence to all financial processes. With RazorpayX, businesses can get access to fully-functional current accounts, supercharge their payouts and automate payroll compliance.
            </p>
            
            <p className="text-sm text-slate-600 mb-4">
              Manage your marketplace, automate bank transfers, collect recurring payments, share invoices with customers and avail working capital loans – all from a single platform. Fast forward your business with Razorpay.
            </p>

            <p className="text-xs text-slate-500 border-t pt-4 mt-4">
              Disclaimer: The RazorpayX powered Current Account and VISA corporate credit card are provided by RBI licensed banks. Your RazorpayX powered Current Account is provided by our partner banks i.e., ICICI, RBL. Yes Bank, etc., in accordance with RBI regulations. RazorpayX itself is not a bank and doesn’t hold or claim to hold a banking license.
            </p>

          <div className="flex items-center space-x-4 mt-6">
              <Image src="/img/logo-1.png" alt="PCI DSS Certified" width={80} height={50} />
              <Image src="/img/logo-2.png" alt="Compliance Logo" width={50} height={50} />
              <Image src="/img/logo-3.png" alt="AICPA SOC" width={50} height={50} />
            </div>
          </div>

          {/* ACCEPT PAYMENTS */}
          <div className="text-sm md:col-span-10 lg:col-span-2">
            <h3 className="text-lg font-semibold mb-3">ACCEPT PAYMENTS</h3>
            <ul className="space-y-2">
              {[
                "Payment Aggregator",
                "Payment Gateway",
                "Payment Pages",
                "Payment Links",
                "Razorpay POS",
                "QR Codes",
                "Subscriptions",
                "Smart Collect",
                "Optimizer",
                "Instant Settlements",
              ].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-blue-700 hover:underline ">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold mt-6 mb-2">PAYROLL</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-blue-700 hover:underline ">
                  RazorpayX Payroll
                </Link>
              </li>
            </ul>

            <h3 className="font-semibold mt-6 mb-2">BECOME A PARTNER</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-blue-700 hover:underline ">
                  Refer & Earn
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-700 hover:underline ">
                  Onboarding APIs
                </Link>
              </li>
            </ul>
          </div>

          {/* BANKING PLUS / DEVELOPERS / RESOURCES */}
          <div className="text-sm md:col-span-10 lg:col-span-2">
            <h3 className="font-semibold mb-3">BANKING PLUS</h3>
            <ul className="space-y-2">
              {[
                "RazorpayX",
                "Source to pay",
                "Current Accounts",
                "Payouts",
                "Payout Links",
                "Corporate Credit Card",
              ].map((i) => (
                <li key={i}>
                  <Link href="#" className="text-blue-700 hover:underline ">
                    {i}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold mt-6 mb-2">DEVELOPERS</h3>
            <ul className="space-y-2">
              {["Docs", "Integrations", "API Reference"].map((i) => (
                <li key={i}>
                  <Link href="#" className="text-blue-700 hover:underline ">
                    {i}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold mt-6 mb-2">RESOURCES</h3>
            <ul className="space-y-2">
              {[
                "Blog",
                "Learn",
                "Customer Stories",
                "Events",
                "Chargeback Guide",
                "Settlement Guide",
              ].map((i) => (
                <li key={i}>
                  <Link href="#" className="text-blue-700 hover:underline ">
                    {i}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY / SUPPORT / CONTACT */}
          <div className="text-sm md:col-span-10 lg:col-span-2">
            <h3 className="font-semibold mb-3">COMPANY</h3>
            <ul className="space-y-2">
              {[
                "About Us",
                "Careers",
                "Terms of Use",
                "Privacy Policy",
                "Responsible Disclosure",
                "Partners",
                "White papers",
                "Corporate Information",
              ].map((i) => (
                <li key={i}>
                  <Link href="#" className="text-blue-700 hover:underline ">
                    {i}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold mt-6 mb-2">HELP & SUPPORT</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-blue-700 hover:underline ">
                  Support
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-700 hover:underline ">
                  Knowledge base
                </Link>
              </li>
            </ul>

            <h3 className="font-semibold mt-6 mb-2">FIND US ONLINE</h3>
            <div className="flex gap-3 text-xl mt-2">
              {/* Simple inline SVG icons to avoid extra deps */}
              <a
                href="#"
                aria-label="facebook"
                className="p-2 rounded hover:bg-gray-100"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2v-3h2.2V9.3c0-2.2 1.3-3.4 3.3-3.4.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0022 12z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="twitter"
                className="p-2 rounded hover:bg-gray-100"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M22 5.9c-.6.3-1.2.6-1.9.7.7-.4 1.3-1 1.6-1.7-.6.4-1.4.6-2.1.8A3.5 3.5 0 0016.3 5c-1.9 0-3.4 1.6-3.4 3.6 0 .3 0 .6.1.9-2.8-.1-5.2-1.5-6.8-3.6-.3.5-.4 1-.4 1.6 0 1.2.6 2.3 1.6 2.9-.6 0-1.2-.2-1.7-.5v.1c0 1.7 1.2 3.1 2.8 3.5-.3.1-.6.1-.9.1-.2 0-.5 0-.7-.1.5 1.6 2 2.8 3.8 2.8A7.1 7.1 0 014 19.6 10 10 0 0022 5.9z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="instagram"
                className="p-2 rounded hover:bg-gray-100"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <path d="M17.5 6.5h.01" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="linkedin"
                className="p-2 rounded hover:bg-gray-100"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M6.94 6.5a1.7 1.7 0 11-.001 3.401A1.7 1.7 0 016.94 6.5zM5 9h4v11H5zM10 9h3.7v1.5h.1c.5-.8 1.7-1.6 3.4-1.6 3.6 0 4.3 2.3 4.3 5.3V20h-4v-4.5c0-1.1 0-2.5-1.5-2.5-1.5 0-1.7 1.1-1.7 2.4V20H10z" />
                </svg>
              </a>
            </div>

            <address className="not-italic text-xs text-gray-500 mt-4">
              Razorpay Software Limited,
              <br />
              1st Floor, SJR Cyber,
              <br />
              Laskar Hosur Road, Adugodi,
              <br />
              Bengaluru 560030, India
            </address>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-xs text-gray-500">
          © Razorpay 2025. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
