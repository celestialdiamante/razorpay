export interface MenuItem {
  title: string;
  href: string;
  badge: string | null;
  description?: string; // optional, safe
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

/** ----------------------
 *  MEGA MENU DATASETS
 *  Payments / Banking / Payroll / Resources
 *  (Always category-based)
 * ---------------------- */

export const Payments: MenuCategory[] = [
  {
    category: "ACCEPT PAYMENTS ONLINE",
    items: [
      { title: "Payment Aggregator", href: "#", badge: null },
      { title: "Payment Gateway", href: "#", badge: null },
      { title: "Payment Links", href: "#", badge: null },
      { title: "Payment Pages", href: "#", badge: null },
      { title: "QR Codes", href: "#", badge: null },
      { title: "UPI Payments", href: "#", badge: "NEW" },
      { title: "Magic Checkout", href: "#", badge: "NEW" },
      { title: "Subscriptions", href: "#", badge: null },
      { title: "Instant Settlement", href: "#", badge: null },
      { title: "Optimizer", href: "#", badge: null }
    ]
  },

  {
    category: "ACCEPT PAYMENTS OFFLINE",
    items: [
      { title: "Razorpay POS", href: "#", badge: null }
    ]
  },

  {
    category: "ALL-IN-ONE PAYMENTS",
    items: [
      { title: "Omnichannel Payments", href: "#", badge: "NEW" }
    ]
  },

  {
    category: "ACCEPT INTERNATIONAL PAYMENTS",
    items: [
      { title: "International Payments", href: "#", badge: null },
      { title: "International Bank Transfers", href: "#", badge: null }
    ]
  },

  {
    category: "BUILT FOR GLOBAL BUSINESSES",
    items: [
      { title: "Accept Payments from India", href: "#", badge: "NEW" }
    ]
  }
];

export const Banking: MenuCategory[] = [
  {
    category: "BUSINESS BANKING PLUS",
    items: [
      { title: "RazorpayX", href: "#", badge: null },
      { title: "Source to Pay", href: "#", badge: "NEW" },
      { title: "Payouts", href: "#", badge: null },
      { title: "Payout Links", href: "#", badge: null },
      { title: "Current Account", href: "#", badge: null },
      { title: "Escrow+ Account", href: "#", badge: "NEW" },
      { title: "Forex/FDI Transfers", href: "#", badge: "NEW" },
      { title: "Bank Account Verification", href: "#", badge: "NEW" },
      { title: "Tax Payments", href: "#", badge: null },
      { title: "Lending Tech Stack", href: "#", badge: null },
      { title: "Corporate Cards", href: "#", badge: "NEW" }
    ]
  },

  {
    category: "CALLOUTS",
    items: [{ title: "View Live Demo", href: "#", badge: null }]
  },

  {
    category: "DIGITAL LENDING",
    items: [{ title: "Razorpay Capital", href: "#", badge: null }]
  },

  {
    category: "START YOUR BUSINESS",
    items: [{ title: "Company Registration", href: "#", badge: null }]
  }
];

export const Payroll: MenuCategory[] = [
  {
    category: "PAYROLL",
    items: [
      { title: "For Startups & SMEs", href: "#", badge: null },
      { title: "For Enterprises", href: "#", badge: "NEW" }
    ]
  }
];

/** ----------------------
 * SIMPLE MENU (NO CATEGORIES)
 * These MUST be plain items.
 * ---------------------- */

export const Partners: MenuItem[] = [
  { title: "Partner Program", href: "#", badge: null },
  { title: "RazorpayX Partners", href: "#", badge: null }
];

/** ----------------------
 * MEGA MENU (CATEGORY BASED)
 * ---------------------- */

export const Resources: MenuCategory[] = [
  {
    category: "AWARENESS",
    items: [
      { title: "Blog", href: "#", badge: null },
      { title: "Learn", href: "#", badge: null },
      { title: "Events", href: "#", badge: null },
      { title: "White Papers", href: "#", badge: null },
      { title: "Customer Stories", href: "#", badge: null }
    ]
  },

  {
    category: "DEVELOPERS",
    items: [
      { title: "Developer Docs", href: "#", badge: null },
      { title: "Integrations", href: "#", badge: null },
      { title: "API Reference", href: "#", badge: null },
      { title: "API Playground", href: "#", badge: null },
      { title: "Onboarding APIs", href: "#", badge: null }
    ]
  },

  {
    category: "SOLUTIONS",
    items: [
      { title: "SaaS", href: "#", badge: null },
      { title: "E-Commerce", href: "#", badge: null },
      { title: "Education", href: "#", badge: null },
      { title: "BFSI", href: "#", badge: null },
      { title: "Freelance", href: "#", badge: null }
    ]
  },

  {
    category: "FREE TOOLS",
    items: [
      { title: "GST Calculator", href: "#", badge: null },
      { title: "Online TDS Payment", href: "#", badge: null },
      { title: "GST Number Search", href: "#", badge: null },
      { title: "GST Search by PAN", href: "#", badge: null },
      { title: "ROI Calculator", href: "#", badge: "NEW" },
      { title: "CAGR Calculator", href: "#", badge: "NEW" }
    ]
  }
];
