import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { 
  CheckSquare, 
  Receipt, 
  Clock, 
  Users, 
  Sparkles,
  BarChart3,
  FileText,
  Shield,
  Zap,
  ArrowRight
} from "lucide-react";

const Features = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeFeature, setActiveFeature] = useState(0);

  // Ensure first feature is visible on mount
  useEffect(() => {
    setActiveFeature(0);
  }, []);

  const features = [
    {
      icon: Sparkles,
      title: "AI Automation",
      description: "Intelligent automation solutions powered by cutting-edge AI technology",
      video: "/our services/AI Automation .mp4",
      paragraph: "Transform your business operations with our advanced AI automation services. We leverage machine learning algorithms to streamline workflows and boost productivity.",
      details: [
        "Machine learning algorithms",
        "Process automation",
        "Intelligent data processing",
        "Smart decision making",
        "Workflow optimization"
      ]
    },
    {
      icon: BarChart3,
      title: "Web Development",
      description: "Modern, responsive web applications built with latest technologies",
      video: "/our services/Web Development .mp4",
      paragraph: "Create stunning, high-performance web applications with cutting-edge technologies like React and Next.js for exceptional user experiences.",
      details: [
        "React & Next.js development",
        "Responsive design",
        "Performance optimization",
        "SEO-friendly architecture",
        "Cross-browser compatibility"
      ]
    },
    {
      icon: Shield,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services",
      video: "/our services/Cloud Solutions .mp4",
      paragraph: "Accelerate your digital transformation with comprehensive cloud solutions. We help businesses migrate and optimize their infrastructure with 99.9% uptime.",
      details: [
        "AWS & Azure deployment",
        "Cloud migration services",
        "Scalable architecture",
        "24/7 monitoring",
        "Cost optimization"
      ]
    },
    {
      icon: Zap,
      title: "App Development",
      description: "Native and cross-platform mobile applications",
      video: "/our services/App Development .mp4",
      paragraph: "Build powerful mobile applications for iOS, Android, and cross-platform solutions. We focus on performance and user experience to maximize your app's potential.",
      details: [
        "iOS & Android apps",
        "Cross-platform solutions",
        "Native performance",
        "App store optimization",
        "User experience design"
      ]
    },
    {
      icon: Users,
      title: "Custom Corporate Solutions",
      description: "Tailored enterprise solutions for your business needs",
      video: "/our services/Custom Corporate Solutions .mp4",
      paragraph: "Develop bespoke enterprise solutions that align with your business processes. We create custom software and scalable solutions with seamless implementation.",
      details: [
        "Enterprise software",
        "Custom integrations",
        "Workflow optimization",
        "Scalable solutions",
        "Legacy system modernization"
      ]
    },
    {
      icon: CheckSquare,
      title: "Shopify Development",
      description: "E-commerce solutions and custom Shopify store development",
      video: "/our services/Shopify Development .mp4",
      paragraph: "Launch and optimize your e-commerce store with expert Shopify development. We create custom themes and optimize for maximum conversions.",
      details: [
        "Custom theme development",
        "App integrations",
        "Payment gateway setup",
        "Store optimization",
        "Conversion rate optimization"
      ]
    },
  ];

  // Scroll event handler for sticky scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const sectionRect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Check if section is in view
      if (sectionRect.top <= 0 && sectionRect.bottom >= windowHeight) {
        // Calculate scroll progress within the section
        const sectionHeight = sectionRef.current.offsetHeight;
        const scrolled = Math.abs(sectionRect.top);
        const scrollProgress = Math.min(scrolled / (sectionHeight - windowHeight), 1);
        
        // Determine active feature based on scroll progress
        const featureIndex = Math.min(
          Math.floor(scrollProgress * features.length),
          features.length - 1
        );
        
        setActiveFeature(featureIndex);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, [features.length]);

  return (
    <section 
      ref={sectionRef} 
      className="relative bg-background"
      style={{ height: `${features.length * 80}vh` }}
    >
      {/* Sticky Container */}
      <div 
        ref={containerRef}
        className="sticky top-0 h-screen flex items-center"
      >
        <div className="container mx-auto px-6 lg:px-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
            
            {/* Left Column - Feature Navigation */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Our Premium <span 
                    className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-4xl md:text-5xl font-light italic"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Services
                  </span>
                </h2>
              </div>

              <nav className="space-y-6">
                {features.map((feature, index) => (
                  <div
                    key={feature.title}
                    className="relative cursor-pointer transition-all duration-300"
                    onClick={() => setActiveFeature(index)}
                  >
                    <div className="flex items-center">
                      {/* Blue vertical bar indicator */}
                      {activeFeature === index && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-full" />
                      )}
                      
                      {/* Feature title */}
                      <h3 className={`text-xl font-medium transition-all duration-300 pl-4 ${
                        activeFeature === index ? 'text-primary' : 'text-gray-600'
                      }`}>
                        {feature.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </nav>
            </div>

            {/* Right Column - Single Card with Content and Image */}
            <div className="relative h-full flex items-center">
              <div className="relative w-full max-w-6xl h-[500px]">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className={`absolute inset-0 bg-white rounded-2xl shadow-lg overflow-hidden ${
                      activeFeature === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: activeFeature === index ? 1 : 0,
                      y: activeFeature === index ? 0 : 20,
                      scale: activeFeature === index ? 1 : 0.95
                    }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  >
                    {/* Single Card Content - Text and Image Side by Side */}
                    <div className="flex h-full">
                      {/* Text Content Section */}
                      <div className="flex-1 p-8 flex flex-col justify-center">
                        {/* Header */}
                        <div className="mb-4">
                          <h3 className="text-2xl font-bold text-black mb-3">
                            {feature.title}
                          </h3>
                          <p className="text-gray-700 text-sm leading-relaxed mb-4">
                            {feature.paragraph}
                          </p>
                        </div>

                        {/* Key Points */}
                        <div className="bg-gray-50 rounded-xl p-4 mb-4 flex-1">
                          <h4 className="text-base font-bold text-black mb-3">
                            Key Features
                          </h4>
                          
                          <div className="space-y-2">
                            {feature.details.map((detail, detailIndex) => (
                              <div key={detailIndex} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                                <span className="text-xs text-gray-700">{detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Discover More Button */}
                        <div className="flex justify-start">
                          <button className="bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-lg">
                            Discover More
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                       {/* Video Section */}
                       <div className="flex-1 bg-gray-100 flex items-center justify-center">
                         <video 
                           src={feature.video} 
                           autoPlay
                           loop
                           muted
                           playsInline
                           className="w-full h-full object-cover"
                         />
                       </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
