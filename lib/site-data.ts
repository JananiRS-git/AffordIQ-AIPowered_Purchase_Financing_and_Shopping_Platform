export type PlatformOffer = {
  marketplace: string;
  price: number;
  rating: number;
  reviews: string;
  bestPrice?: boolean;
  url: string;
};

export type ForecastPoint = {
  label: string;
  price: number;
};

export const navigation = [
  { label: "Search", href: "/search" },
  { label: "Calculator", href: "/calculator" },
  { label: "Affordability", href: "/affordability" },
  { label: "Forecast", href: "/forecast" },
  { label: "Dashboard", href: "/dashboard" }
];

export const heroStats = [
  { value: "4+", label: "Marketplaces", detail: "Amazon, Flipkart, Meesho, and more" },
  { value: "91.2%", label: "Loan model accuracy", detail: "Demo classifier benchmark" },
  { value: "₹2,699", label: "30-day wait savings", detail: "Best forecasted delta" },
  { value: "92/100", label: "Buy Now Score", detail: "Composite decision result" }
];

export const featureModules = [
  {
    title: "Product Search",
    description:
      "Compare live offers across Amazon, Flipkart, Meesho, and other marketplaces in one trusted view.",
    accent: "blue"
  },
  {
    title: "Loan Prediction",
    description:
      "Estimate approval probability using income, credit, employment, and repayment history signals.",
    accent: "violet"
  },
  {
    title: "Affordability Engine",
    description:
      "Understand EMI burden, debt-to-income ratio, and overall risk before you commit to a purchase.",
    accent: "teal"
  },
  {
    title: "Price Forecasting",
    description:
      "Forecast short-term product pricing so the user can decide whether to buy now or wait.",
    accent: "amber"
  },
  {
    title: "Buy Now Score",
    description:
      "A single 0-100 recommendation score that blends price, affordability, and loan confidence.",
    accent: "rose"
  }
];

export const productOffers: PlatformOffer[] = [
  {
    marketplace: "Amazon",
    price: 78999,
    rating: 4.2,
    reviews: "2.1K reviews",
    url: "https://www.amazon.in/s?k=HP+Victus+Gaming+Laptop"
  },
  {
    marketplace: "Flipkart",
    price: 76499,
    rating: 4.5,
    reviews: "3.8K reviews",
    bestPrice: true,
    url: "https://www.flipkart.com/search?q=HP+Victus+Gaming+Laptop"
  },
  {
    marketplace: "Meesho",
    price: 79200,
    rating: 3.9,
    reviews: "842 reviews",
    url: "https://www.meesho.com/search?q=HP+Victus+Gaming+Laptop"
  }
];

export const alternativeProducts = [
  {
    name: "HP Victus 15",
    spec: "8GB RAM · Ryzen 5 · 512GB SSD",
    price: 68000,
    save: 8499
  },
  {
    name: "Lenovo LOQ 15",
    spec: "8GB RAM · i5-12th · 512GB SSD",
    price: 62000,
    save: 14499
  },
  {
    name: "ASUS TUF Gaming F15",
    spec: "8GB RAM · i5-12500H · 512GB",
    price: 59000,
    save: 17499
  },
  {
    name: "Acer Nitro 5",
    spec: "8GB RAM · Ryzen 5 · 512GB SSD",
    price: 55990,
    save: 20509
  }
];

export const forecastSeries: Record<"7" | "15" | "30", ForecastPoint[]> = {
  "7": [
    { label: "Day 1", price: 76499 },
    { label: "Day 2", price: 76200 },
    { label: "Day 3", price: 76350 },
    { label: "Day 4", price: 76100 },
    { label: "Day 5", price: 75800 },
    { label: "Day 6", price: 75500 },
    { label: "Day 7", price: 75100 }
  ],
  "15": [
    { label: "Now", price: 76499 },
    { label: "Day 3", price: 76200 },
    { label: "Day 5", price: 75900 },
    { label: "Day 7", price: 75500 },
    { label: "Day 9", price: 75000 },
    { label: "Day 12", price: 74500 },
    { label: "Day 15", price: 74200 }
  ],
  "30": [
    { label: "Now", price: 76499 },
    { label: "Week 1", price: 75800 },
    { label: "Week 2", price: 74900 },
    { label: "Week 3", price: 74200 },
    { label: "Week 4", price: 73800 }
  ]
};

export const dashboardApplications = [
  {
    applicant: "Priya Sharma",
    product: "HP Victus Laptop",
    loanAmount: "₹66,499",
    emi: "₹6,200/mo",
    score: 91,
    status: "Pending"
  },
  {
    applicant: "Rahul Nair",
    product: "Samsung Galaxy S24",
    loanAmount: "₹45,000",
    emi: "₹4,100/mo",
    score: 87,
    status: "Approved"
  },
  {
    applicant: "Anjali Verma",
    product: "Sony Bravia 55\" TV",
    loanAmount: "₹55,000",
    emi: "₹5,100/mo",
    score: 62,
    status: "Needs Info"
  },
  {
    applicant: "Vikram Joshi",
    product: "MacBook Air M2",
    loanAmount: "₹95,000",
    emi: "₹9,200/mo",
    score: 38,
    status: "Rejected"
  }
];

export const roadmap = [
  {
    phase: "Phase 1",
    title: "Foundation",
    items: [
      "Set up Next.js, Prisma, and design system.",
      "Ship product search, EMI, affordability, and forecast pages.",
      "Persist user profiles and search history."
    ]
  },
  {
    phase: "Phase 2",
    title: "Intelligence",
    items: [
      "Connect real marketplace data feeds.",
      "Train loan-approval and affordability models.",
      "Store recommendations, score explanations, and review notes."
    ]
  },
  {
    phase: "Phase 3",
    title: "Operational Workflow",
    items: [
      "Add authentication and RBAC for users and managers.",
      "Enable document uploads and OCR verification.",
      "Build review queues, decisions, and audit trails."
    ]
  },
  {
    phase: "Phase 4",
    title: "Scale",
    items: [
      "Improve model explainability and observability.",
      "Add alerts, push notifications, and mobile-ready workflows.",
      "Expand to more categories and partner lenders."
    ]
  }
];