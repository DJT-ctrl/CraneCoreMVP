export const plans = [
  {
    name: "Free",
    price: "€0",
    period: "/month",
    features: ["5 projects", "Basic analysis", "Email support"],
    current: false,
  },
  {
    name: "Pro",
    price: "€49",
    period: "/month",
    features: ["Unlimited projects", "Advanced optimization", "Priority support", "API access"],
    current: true,
  },
  {
    name: "Enterprise",
    price: "€199",
    period: "/month",
    features: ["Everything in Pro", "Custom integrations", "Dedicated support", "SLA guarantee"],
    current: false,
  },
];

export const invoices = [
  { id: "INV-001", date: "Dec 1, 2024", amount: "€49.00", status: "Paid" },
  { id: "INV-002", date: "Nov 1, 2024", amount: "€49.00", status: "Paid" },
  { id: "INV-003", date: "Oct 1, 2024", amount: "€49.00", status: "Paid" },
  { id: "INV-004", date: "Sep 1, 2024", amount: "€49.00", status: "Paid" },
];
