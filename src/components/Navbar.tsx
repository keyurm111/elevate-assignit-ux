import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredService, setHoveredService] = useState(0);
  const [servicesTimeout, setServicesTimeout] = useState<NodeJS.Timeout | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleServicesMouseEnter = () => {
    if (servicesTimeout) {
      clearTimeout(servicesTimeout);
      setServicesTimeout(null);
    }
    setServicesOpen(true);
  };

  const handleServicesMouseLeave = () => {
    const timeout = setTimeout(() => {
      setServicesOpen(false);
    }, 500); // 500ms delay before closing - much longer for better UX
    setServicesTimeout(timeout);
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (servicesTimeout) {
        clearTimeout(servicesTimeout);
      }
    };
  }, [servicesTimeout]);

  const navLinks = [
    { name: "AI Automation", path: "/ai-automation" },
    { name: "ERP Solutions", path: "/erp-solutions" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
  ];

  const servicesItems = [
    { 
      name: "AI Automation", 
      path: "/services/ai-automation",
      image: "/our services/AI Automation .mp4",
      description: "Intelligent automation solutions"
    },
    { 
      name: "Web Development", 
      path: "/services/web-development",
      image: "/our services/Web Development .mp4",
      description: "Modern, responsive web applications"
    },
    { 
      name: "Cloud Solutions", 
      path: "/services/cloud-solutions",
      image: "/our services/Cloud Solutions .mp4",
      description: "Scalable cloud infrastructure"
    },
    { 
      name: "App Development", 
      path: "/services/app-development",
      image: "/our services/App Development .mp4",
      description: "Native and cross-platform apps"
    },
    { 
      name: "Custom Corporate Solutions", 
      path: "/services/custom-corporate",
      image: "/our services/Custom Corporate Solutions .mp4",
      description: "Tailored enterprise solutions"
    },
    { 
      name: "Shopify Development", 
      path: "/services/shopify-development",
      image: "/our services/Shopify Development .mp4",
      description: "E-commerce solutions"
    },
  ];


  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-20">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="relative">
              {/* Star outline */}
              <div className="w-8 h-8 border border-blue-300 rounded-full flex items-center justify-center">
                {/* S icon with gradient */}
                <div className="w-6 h-6 bg-gradient-to-b from-blue-400 to-blue-600 rounded-sm flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
              </div>
            </div>
            <span className="text-xl font-bold text-gray-800">
              <span className="font-normal">Super</span><span className="font-bold">Profile</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center">
            <div className="bg-gray-100 rounded-lg px-4 py-2 flex items-center space-x-1 relative">
              {/* Services Dropdown */}
              <div 
                className="relative"
                onMouseEnter={handleServicesMouseEnter}
                onMouseLeave={handleServicesMouseLeave}
              >
                <button
                  className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors rounded-md flex items-center gap-1"
                >
                  Services
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>


              {/* Regular Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors rounded-md ${
                    location.pathname === link.path 
                      ? "bg-gray-200 text-gray-800" 
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Services Dropdown - Fixed Position */}
              {servicesOpen && (
                <>
                  {/* Invisible bridge to prevent dropdown from disappearing */}
                  <div
                    onMouseEnter={handleServicesMouseEnter}
                    onMouseLeave={handleServicesMouseLeave}
                    className="absolute top-full left-1/2 transform -translate-x-1/2 w-[600px] h-8 z-40"
                  />
                  <div
                    onMouseEnter={handleServicesMouseEnter}
                    onMouseLeave={handleServicesMouseLeave}
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-[600px] bg-white rounded-lg shadow-lg border border-gray-200 z-50 overflow-hidden p-1"
                  >
                  <div className="flex">
                    {/* Menu Items */}
                    <div 
                      className="w-1/2 py-4"
                      onMouseEnter={handleServicesMouseEnter}
                      onMouseLeave={handleServicesMouseLeave}
                    >
                      {servicesItems.map((item, index) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onMouseEnter={() => setHoveredService(index)}
                          className="flex items-center gap-3 px-4 py-4 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors group"
                        >
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                            {item.name}
                          </div>
                        </div>
                        </Link>
                      ))}
                    </div>
                    
                    {/* Large Preview */}
                    <div 
                      className="w-1/2 bg-gray-50 flex items-center justify-center p-4"
                      onMouseEnter={handleServicesMouseEnter}
                      onMouseLeave={handleServicesMouseLeave}
                    >
                      <div className="w-full h-64 rounded-lg overflow-hidden bg-white shadow-sm relative">
                        {servicesItems.map((item, index) => (
                          <div
                            key={index}
                            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                              index === hoveredService ? 'opacity-100' : 'opacity-0'
                            }`}
                          >
                            {item.image.endsWith('.mp4') ? (
                              <video 
                                src={item.image} 
                                className="w-full h-full object-cover"
                                muted
                                loop
                                playsInline
                                autoPlay
                              />
                            ) : (
                              <img 
                                src={item.image} 
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  </div>
                </>
              )}

            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Link to="/contact">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-medium">
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden transition-all duration-300 ${
              scrolled ? "bg-white/90 backdrop-blur-md" : "bg-transparent"
            }`}
          >
            <div className="container mx-auto px-6 lg:px-20 py-4 space-y-4">
              {/* Services Mobile Dropdown */}
              <div>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex items-center justify-between w-full py-3 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {servicesOpen && (
                  <div className="ml-4 mt-2 space-y-2">
                    {servicesItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => {
                          setIsOpen(false);
                          setServicesOpen(false);
                        }}
                        className="flex items-center gap-3 py-3 text-sm text-gray-500 hover:text-gray-700 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          {item.image.endsWith('.mp4') ? (
                            <video 
                              src={item.image} 
                              className="w-full h-full object-cover"
                              muted
                              loop
                              playsInline
                            />
                          ) : (
                            <img 
                              src={item.image} 
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                            {item.name}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>


              {/* Regular Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 text-sm font-medium transition-colors hover:text-gray-800 ${
                    location.pathname === link.path ? "text-gray-800" : "text-gray-600"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link to="/contact" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
