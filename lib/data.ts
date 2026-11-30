import { Briefcase, Palette, Rocket, ShoppingBag, GraduationCap, User, Sparkles, Smartphone, SlidersHorizontal, Zap, Wallet } from "lucide-react";

export type Variant = "business" | "portfolio" | "shop" | "edu" | "landing" | "personal";

export const TEMPLATES: { id: string; name: string; desc: string; price: string; variant: Variant; accent: string; bg: string }[] = [
  { id: "t1", name: "Corporate Pro", desc: "Clean company profile with services, team, and contact sections.", price: "Rp 149.000", variant: "business", accent: "#2F4BFF", bg: "#EDF0FF" },
  { id: "t2", name: "Folio Studio", desc: "Bold portfolio layout for designers, photographers, and creatives.", price: "Rp 129.000", variant: "portfolio", accent: "#0D1B2A", bg: "#E9EDF2" },
  { id: "t3", name: "Shoply", desc: "Product-focused storefront with catalog grid and clear buy buttons.", price: "Rp 199.000", variant: "shop", accent: "#0E9F78", bg: "#E5F6F0" },
  { id: "t4", name: "Learnly", desc: "Course and class pages for tutors, schools, and online academies.", price: "Rp 169.000", variant: "edu", accent: "#E8590C", bg: "#FFF0E6" },
  { id: "t5", name: "Launchpad", desc: "High-converting single page to announce a product or offer.", price: "Rp 99.000", variant: "landing", accent: "#7048E8", bg: "#F0EBFD" },
  { id: "t6", name: "Hello Me", desc: "A simple personal site with bio, highlights, and links.", price: "Rp 79.000", variant: "personal", accent: "#D6336C", bg: "#FCE8EF" },
];

export const CATEGORIES = [
  { name: "Business Website", count: 12, icon: Briefcase },
  { name: "Portfolio Website", count: 9, icon: Palette },
  { name: "Landing Page", count: 15, icon: Rocket },
  { name: "E-Commerce", count: 8, icon: ShoppingBag },
  { name: "Education", count: 6, icon: GraduationCap },
  { name: "Personal Website", count: 10, icon: User },
];

export const FEATURES = [
  { title: "Modern Design", desc: "Current layouts and typography that make small brands look established.", icon: Sparkles },
  { title: "Responsive Layout", desc: "Every template adapts cleanly from phones to wide desktop screens.", icon: Smartphone },
  { title: "Easy to Customize", desc: "Swap text, colors, and images without touching complex code.", icon: SlidersHorizontal },
  { title: "Ready to Use", desc: "Download, edit, publish. Most buyers go live within a day.", icon: Zap },
  { title: "Affordable Solutions", desc: "Pay once for a professional site, with no agency invoice.", icon: Wallet },
];
