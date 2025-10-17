import { motion } from "framer-motion";

const HighlightStrip = () => {
  const featuredLogos = [
    { name: "WORLD", style: "text-gray-400 font-bold uppercase text-xl" },
    { name: "techgraph!", style: "text-black font-bold lowercase text-xl" },
    { name: "Business Today", style: "text-black font-bold text-xl" },
    { name: "Business Standard", style: "text-gray-700 font-medium text-xl" },
    { name: "THE ECONOMIC TIMES", style: "text-gray-700 font-medium uppercase text-xl" },
    { name: "The Print", style: "text-black font-bold text-xl" },
    { name: "Entrepreneur", style: "text-gray-700 font-medium text-xl" },
  ];

  // Duplicate for seamless loop
  const duplicatedLogos = [...featuredLogos, ...featuredLogos];

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="text-center mb-8">
        <h2 className="text-gray-800 font-bold uppercase tracking-wider text-sm">
          FEATURED IN
        </h2>
        </div>
        
        <div className="relative">
        <motion.div
          animate={{ x: [0, -50 * featuredLogos.length] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-16 items-center"
        >
          {duplicatedLogos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 whitespace-nowrap"
            >
              <span className={logo.style}>
                {logo.name}
              </span>
            </div>
          ))}
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HighlightStrip;
