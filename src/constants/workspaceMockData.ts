export const materials = [
  { name: "Concrete C25/30", quantity: "450 m³", price: "€120/m³", total: "€54,000" },
  { name: "Steel Rebar B500B", quantity: "12,500 kg", price: "€1.20/kg", total: "€15,000" },
  { name: "Structural Steel S355", quantity: "8,200 kg", price: "€2.50/kg", total: "€20,500" },
  { name: "Brick Masonry", quantity: "2,800 units", price: "€0.85/unit", total: "€2,380" },
  { name: "Insulation XPS", quantity: "680 m²", price: "€45/m²", total: "€30,600" },
  { name: "Glass Facade", quantity: "320 m²", price: "€180/m²", total: "€57,600" },
];

export const complianceItems = [
  { code: "EN 1992-1-1", status: "pass", desc: "Concrete structures - General rules" },
  { code: "EN 1993-1-1", status: "pass", desc: "Steel structures - General rules" },
  { code: "EN 1996-1-1", status: "warning", desc: "Masonry structures - Check fire rating" },
  { code: "EN 1998-1", status: "pass", desc: "Seismic design - Zone 2 compliant" },
  { code: "DIN 4108-2", status: "pass", desc: "Thermal protection in buildings" },
];

export const costBreakdown = [
  { category: "Structural", amount: "€89,500", percentage: 45 },
  { category: "Facade", amount: "€57,600", percentage: 29 },
  { category: "Insulation", amount: "€30,600", percentage: 15 },
  { category: "Other", amount: "€22,380", percentage: 11 },
];
