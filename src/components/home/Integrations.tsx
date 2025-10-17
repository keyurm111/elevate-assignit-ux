import { motion } from "framer-motion";
import { ArrowRight, Zap, Sparkles } from "lucide-react";

const Integrations = () => {
  const integrations = [
    { name: "Gmail", logo: "/logos/44.png" },
    { name: "Sheets", logo: "/logos/45.png" },
    { name: "Mailchimp", logo: "/logos/46.png" },
    { name: "Asana", logo: "/logos/47.png" },
    { name: "Kit", logo: "/logos/48.png" },
    { name: "Calendar", logo: "/logos/49.png" },
    { name: "Outlook", logo: "/logos/50.png" },
    { name: "Analytics", logo: "/logos/51.png" }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >

            {/* Title */}
            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Seamless AI <span 
                className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-4xl md:text-5xl font-light italic"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Integrations
              </span> That Work Everywhere
            </h2>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed">
              We integrate powerful AI tools directly into your existing platforms, enabling you to automate tasks, ensure your operations run seamlessly.
            </p>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-lg"
            >
              Get Started for Free
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Right Column - Circular Integrations Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center justify-center"
          >
            {/* Circular Integration Hub */}
            <div className="relative w-[500px] h-[500px] flex items-center justify-center">
              {/* Concentric Circles */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[420px] h-[420px] border border-primary/20 rounded-full"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[340px] h-[340px] border border-primary/10 rounded-full"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[260px] h-[260px] border border-primary/5 rounded-full"></div>
              </div>

              {/* Central Hub with Glowing Ring */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative z-10 w-24 h-24 bg-white rounded-2xl shadow-lg border border-border flex items-center justify-center"
              >
                {/* Glowing Ring */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary via-accent to-primary opacity-20 blur-sm"></div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary via-accent to-primary opacity-30"></div>
                <div className="absolute inset-1 rounded-xl bg-white"></div>
                
                {/* Central Icon */}
                <div className="relative z-10">
                  <Sparkles className="w-10 h-10 text-primary" />
                </div>
              </motion.div>

              {/* Rotating Container for Orbiting Icons */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                {/* Orbiting Integration Icons */}
                {integrations.map((integration, index) => {
                  const angle = (index * 360) / integrations.length;
                  const radius = 180;
                  const x = Math.cos((angle * Math.PI) / 180) * radius;
                  const y = Math.sin((angle * Math.PI) / 180) * radius;

                  return (
                    <motion.div
                      key={integration.name}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      animate={{ rotate: -360 }}
                      transition={{ 
                        duration: 0.5, 
                        delay: 0.6 + (index * 0.1),
                        type: "spring",
                        stiffness: 100,
                        rotate: {
                          duration: 20,
                          repeat: Infinity,
                          ease: "linear"
                        }
                      }}
                      className="absolute w-16 h-16 bg-white rounded-full shadow-md border border-border flex items-center justify-center group hover:scale-110 transition-all duration-300"
                      style={{
                        left: `calc(50% + ${x}px - 32px)`,
                        top: `calc(50% + ${y}px - 32px)`,
                      }}
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center">
                        <img 
                          src={integration.logo} 
                          alt={integration.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Static Connection Lines */}
              {integrations.map((integration, index) => {
                const angle = (index * 360) / integrations.length;
                const radius = 180;
                
                return (
                  <div 
                    key={`line-${index}`}
                    className="absolute w-px bg-primary/20"
                    style={{
                      height: `${radius - 80}px`,
                      transformOrigin: 'top',
                      transform: `rotate(${angle}deg)`,
                      left: '50%',
                      top: '50%',
                      zIndex: -1
                    }}
                  ></div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;