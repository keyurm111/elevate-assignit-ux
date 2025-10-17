import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden mx-4 mt-0 mb-8 rounded-3xl shadow-2xl">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>

      <div className="container mx-auto px-6 lg:px-20 py-12 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-white"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Keep every project on track with{' '}
            <span 
              className="italic"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Assign It
            </span>
            .
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-center"
          >
            <Link to="/demo">
              <Button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-full text-lg font-medium border border-white/20 shadow-lg group">
                <ArrowRight className="mr-2 group-hover:translate-x-1 transition-transform" size={20} />
                Get Started
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
