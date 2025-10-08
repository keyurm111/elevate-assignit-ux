import { motion } from "framer-motion";
import { 
  CheckSquare, 
  Receipt, 
  Clock, 
  Users, 
  Sparkles,
  TrendingUp,
  Shield,
  Zap
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: CheckSquare,
      title: "Smart Task Management",
      description: "AI-powered task prioritization, automated scheduling, and intelligent deadline management. Never miss an important task again.",
      details: [
        "Automatic task prioritization based on urgency and importance",
        "Smart deadline suggestions with conflict detection",
        "Collaborative task boards with real-time updates",
        "Custom workflows and automation rules",
      ],
    },
    {
      icon: Receipt,
      title: "Expense Management",
      description: "Complete expense tracking solution with receipt scanning, automated categorization, and real-time reporting.",
      details: [
        "OCR-powered receipt scanning and data extraction",
        "Automatic expense categorization and tagging",
        "Multi-currency support with real-time conversion",
        "Customizable approval workflows",
      ],
    },
    {
      icon: Clock,
      title: "Attendance System",
      description: "Modern attendance tracking with geolocation, biometric integration, and automated timesheet generation.",
      details: [
        "GPS-based check-in/check-out with geofencing",
        "Biometric authentication support",
        "Automatic overtime calculation",
        "Leave management and holiday calendars",
      ],
    },
    {
      icon: Users,
      title: "Team Hierarchy",
      description: "Define organizational structure with granular role-based access control and permission management.",
      details: [
        "Flexible organizational hierarchy setup",
        "Role-based permissions and access control",
        "Team and department management",
        "Custom role creation and assignment",
      ],
    },
    {
      icon: Sparkles,
      title: "AI-Powered Tools",
      description: "Leverage artificial intelligence for content generation, automation, and intelligent insights.",
      details: [
        "AI blog and content generation",
        "Automated invoice creation and sending",
        "Smart document analysis and extraction",
        "Predictive analytics and recommendations",
      ],
    },
    {
      icon: TrendingUp,
      title: "Advanced Analytics",
      description: "Comprehensive analytics dashboard with customizable reports and real-time insights.",
      details: [
        "Real-time performance metrics and KPIs",
        "Custom report builder with templates",
        "Data visualization and charts",
        "Export capabilities in multiple formats",
      ],
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Enterprise-grade security with data encryption, audit logs, and compliance certifications.",
      details: [
        "End-to-end data encryption",
        "Comprehensive audit trails",
        "GDPR and SOC 2 compliant",
        "Two-factor authentication",
      ],
    },
    {
      icon: Zap,
      title: "Integrations",
      description: "Connect seamlessly with your favorite tools and platforms through our extensive integration library.",
      details: [
        "Pre-built integrations with popular tools",
        "RESTful API for custom integrations",
        "Webhook support for real-time updates",
        "Zapier and Make.com compatibility",
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="py-16 gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Powerful Features for
              <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Modern Teams
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Everything you need to manage your business operations efficiently and effectively
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-8 rounded-2xl shadow-glass hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mb-6 glow-blue-sm">
                  <feature.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground mb-6">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-sm text-muted-foreground">{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
