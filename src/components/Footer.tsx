import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const footerLinks = {
    Discover: [
      { name: "Buy & Sell", path: "/buy-sell" },
      { name: "Merchant", path: "/merchant" },
      { name: "Giving back", path: "/giving-back" },
      { name: "Help & Support", path: "/help" },
    ],
    About: [
      { name: "Staff", path: "/staff" },
      { name: "Team", path: "/team" },
      { name: "Careers", path: "/careers" },
      { name: "Blog", path: "/blog" },
    ],
    Resources: [
      { name: "Security", path: "/security" },
      { name: "Global", path: "/global" },
      { name: "Charts", path: "/charts" },
      { name: "Privacy", path: "/privacy" },
    ],
    Social: [
      { name: "Facebook", path: "#" },
      { name: "Twitter", path: "#" },
      { name: "Instagram", path: "#" },
      { name: "LinkedIn", path: "#" },
    ],
  };

  const partners = [
    "COMPANY 01",
    "COMPANY 02", 
    "COMPANY 03",
    "COMPANY 04",
    "COMPANY 05",
    "COMPANY 06"
  ];

  const legalLinks = [
    { name: "Terms", path: "/terms" },
    { name: "Privacy", path: "/privacy" },
    { name: "Compliances", path: "/compliances" },
  ];

  return (
    <footer className="relative bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{ 
            scale: [1.1, 1, 1.1],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-20 left-10 w-24 h-24 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-xl"
        />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Top Band - Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-end mb-8"
        >
          <div className="flex items-center space-x-3">
            <input
              type="email"
              placeholder="Enter email address"
              className="px-4 py-3 bg-white text-gray-900 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 text-sm shadow-lg"
            />
            <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white px-6 py-3 rounded-xl font-medium text-sm shadow-lg">
              SUBSCRIBE
            </Button>
          </div>
        </motion.div>

        {/* Middle Band - Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold">A</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                ASSIGN IT
              </span>
            </div>
            <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
              A small river named Duden flows by their place and supplies it with the necessary regelialia.
            </p>
            <Link 
              to="/about" 
              className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group"
            >
              read more 
              <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" size={14} />
            </Link>
          </motion.div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="font-bold mb-4 text-foreground text-sm uppercase tracking-wide">{category}</h3>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (categoryIndex * 0.1) + (linkIndex * 0.05) }}
                  >
                    <Link
                      to={link.path}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm hover:translate-x-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-border/50 pt-6 mb-6"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <span className="text-foreground font-medium text-sm">Our Partner:</span>
              <div className="flex items-center space-x-4 flex-wrap">
                {partners.map((partner, index) => (
                  <motion.div
                    key={partner}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center space-x-2"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground text-sm">{partner}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <Link 
              to="/partners" 
              className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group"
            >
              See All 
              <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" size={14} />
            </Link>
          </div>
        </motion.div>

        {/* Bottom Band - Copyright and Legal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-border/50 pt-6"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
              <p className="text-muted-foreground text-sm">
                Copyright ©2025 All rights reserved | This template is made with 
                <span className="text-red-500 mx-1">❤️</span> 
                by Assign It
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              {legalLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
