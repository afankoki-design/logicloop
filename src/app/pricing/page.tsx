import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata = {
  title: "Pricing Plans | LogicLoop",
  description: "Transparent pricing for scalable AI automation systems.",
};

export default function PricingPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6 mb-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Simple, Transparent Pricing</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          No hidden fees. Just powerful automation systems that generate exponential ROI for your business.
        </p>
      </div>
      
      <PricingSection />
      <FaqSection />
    </div>
  );
}
