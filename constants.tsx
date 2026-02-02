
import React from 'react';
import { CompliancePoint, Product } from './types';

export const COMPLIANCE_POINTS: CompliancePoint[] = [
  {
    title: "Approved Procurement",
    description: "All products are procured exclusively from verified and approved vendors to ensure base quality.",
    icon: "🤝"
  },
  {
    title: "Hygienic Storage",
    description: "Controlled conditions and hygienic storage environments to maintain freshness and prevent contamination.",
    icon: "❄️"
  },
  {
    title: "Strict Inspection",
    description: "Every batch is subjected to rigorous quality inspection protocols before being dispatched to our clients.",
    icon: "🔍"
  },
  {
    title: "FIFO / FEFO Standards",
    description: "Strict adherence to First-In-First-Out and First-Expiry-First-Out inventory management practices.",
    icon: "🔄"
  },
  {
    title: "Batch Traceability",
    description: "Comprehensive tracking system for every batch, ensuring transparency and accountability in the supply chain.",
    icon: "📊"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Premium Basmati Rice",
    category: "Grains",
    description: "Long-grain aromatic rice grown in the fertile plains of North India, processed with zero additives.",
    image: "https://picsum.photos/seed/rice/600/400",
    benefits: ["Naturally Aged", "Gluten-Free", "Rich Aroma"]
  },
  {
    id: "2",
    name: "Organic Turmeric Powder",
    category: "Spices",
    description: "High-curcumin turmeric sourced from organic farms, dried and ground under strict quality control.",
    image: "https://picsum.photos/seed/turmeric/600/400",
    benefits: ["High Curcumin", "No Artificial Colors", "Immunity Booster"]
  },
  {
    id: "3",
    name: "Whole Wheat (Sharbati)",
    category: "Grains",
    description: "Selected Sharbati wheat grains known for their high protein content and golden texture.",
    image: "https://picsum.photos/seed/wheat/600/400",
    benefits: ["High Protein", "Superior Taste", "Non-GMO"]
  },
  {
    id: "4",
    name: "Red Chili Flakes",
    category: "Spices",
    description: "Crushed dried chilies with balanced heat, perfect for seasoning and culinary enhancements.",
    image: "https://picsum.photos/seed/chili/600/400",
    benefits: ["Stone Ground", "Pungent Flavor", "Fresh Batch"]
  },
  {
    id: "5",
    name: "Yellow Toor Dal",
    category: "Pulses",
    description: "Unpolished split pigeon peas, rich in protein and easily digestible, a staple for every kitchen.",
    image: "https://picsum.photos/seed/dal/600/400",
    benefits: ["Unpolished", "High Fiber", "Fast Cooking"]
  },
  {
    id: "6",
    name: "Cold Pressed Coconut Oil",
    category: "Edibles",
    description: "Extracted from sun-dried copra, maintaining all natural nutrients and anti-oxidants.",
    image: "https://picsum.photos/seed/oil/600/400",
    benefits: ["Virgin Quality", "Zero Cholesterol", "Multipurpose"]
  }
];
