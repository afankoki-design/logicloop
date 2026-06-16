import { ContactSection } from "@/components/sections/ContactSection";

export const metadata = {
  title: "Contact Us | LogicLoop",
  description: "Get in touch with the LogicLoop team to discuss your AI automation needs.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 md:px-6 text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Contact Us</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          We are here to help you scale. Book a free consultation or drop us a message below.
        </p>
      </div>
      
      <ContactSection />
    </div>
  );
}
