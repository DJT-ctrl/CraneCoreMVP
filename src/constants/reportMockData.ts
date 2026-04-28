export const metrics = [
  { label: "Total Savings", value: "€14,500", change: "-12.3%", color: "text-success" },
  { label: "Material Reduction", value: "8.2%", change: "Concrete", color: "text-primary" },
  { label: "CO₂ Avoided", value: "2.4 tons", change: "Eco Impact", color: "text-success" },
];

export const comparisons = [
  {
    id: 1,
    title: "Concrete Mix",
    before: { label: "C30/37", cost: "€68,400", quantity: "570 m³" },
    after: { label: "C25/30", cost: "€54,000", quantity: "450 m³" },
    savings: "€14,400",
  },
  {
    id: 2,
    title: "Rebar Configuration",
    before: { label: "B500B Standard", cost: "€16,800", quantity: "14,000 kg" },
    after: { label: "B500B Optimized", cost: "€15,000", quantity: "12,500 kg" },
    savings: "€1,800",
  },
  {
    id: 3,
    title: "Foundation Type",
    before: { label: "Strip Foundation", cost: "€28,000", quantity: "Linear 120m" },
    after: { label: "Pad Foundation", cost: "€22,400", quantity: "28 pads" },
    savings: "€5,600",
  },
];
