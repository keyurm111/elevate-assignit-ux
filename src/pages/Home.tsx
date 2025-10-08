import Hero from "@/components/home/Hero";
import HighlightStrip from "@/components/home/HighlightStrip";
import Features from "@/components/home/Features";
import AITools from "@/components/home/AITools";
import Hierarchy from "@/components/home/Hierarchy";
import Dashboard from "@/components/home/Dashboard";
import Integrations from "@/components/home/Integrations";
import Pricing from "@/components/home/Pricing";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <HighlightStrip />
      <Features />
      <AITools />
      <Hierarchy />
      <Dashboard />
      <Integrations />
      <Pricing />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Home;
