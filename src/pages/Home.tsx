import Hero from "@/components/home/Hero";
import HighlightStrip from "@/components/home/HighlightStrip";
import Features from "@/components/home/Features";
import AISuite from "../components/home/AISuite";
import Integrations from "@/components/home/Integrations";
import Testimonials from "@/components/home/Testimonials";
import BlogPreview from "@/components/home/BlogPreview";
import CTA from "@/components/home/CTA";
import FAQ from "@/components/home/FAQ";

const Home = () => {
  return (
    <div className="min-h-screen pt-16">
      <Hero />
      <HighlightStrip />
      <Features />
      <AISuite />
      <Integrations />
      <Testimonials />
      <BlogPreview />
      <CTA />
      <FAQ />
    </div>
  );
};

export default Home;
