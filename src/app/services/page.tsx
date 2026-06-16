import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";

export const metadata = {
  title: "Our Services | LogicLoop",
  description: "Explore our AI Automation, Chatbot, and Workflow integration services.",
};

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6 mb-12 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our Services</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Comprehensive automation solutions tailored for modern businesses aiming for exponential scale.
        </p>
      </div>
      
      <ServicesSection />
      <ProcessSection />
    </div>
  );
}
