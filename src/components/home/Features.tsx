import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  CheckSquare, 
  Receipt, 
  Clock, 
  Users, 
  Sparkles 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: CheckSquare,
      title: "Task & Schedule Management",
      description: "Intelligent task prioritization with AI-powered scheduling. Automate workflows and never miss a deadline.",
      align: "left" as const,
    },
    {
      icon: Receipt,
      title: "Expense Management",
      description: "Track, categorize, and analyze expenses in real-time. Generate reports with a single click and streamline reimbursements.",
      align: "right" as const,
    },
    {
      icon: Clock,
      title: "Attendance Tracking",
      description: "Automated attendance monitoring with geolocation and biometric integration. Real-time insights into team presence.",
      align: "left" as const,
    },
    {
      icon: Users,
      title: "User Management & Hierarchy",
      description: "Define organizational structure with role-based access control. From SuperAdmin to Member, manage permissions seamlessly.",
      align: "right" as const,
    },
    {
      icon: Sparkles,
      title: "AI Tools Suite",
      description: "Leverage AI for blog generation, invoice creation, bulk operations, and smart task prioritization.",
      align: "left" as const,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need in{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              One Platform
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to transform how your team works
          </p>
        </motion.div>

        <div className="space-y-32">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ feature, index }: { feature: any; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: feature.align === "left" ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`grid md:grid-cols-2 gap-12 items-center ${
        feature.align === "right" ? "md:grid-flow-dense" : ""
      }`}
    >
      <div className={feature.align === "right" ? "md:col-start-2" : ""}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass p-8 rounded-2xl shadow-glass hover:shadow-xl transition-shadow"
        >
          <div className="w-16 h-16 rounded-xl gradient-accent flex items-center justify-center mb-6 glow-blue-sm">
            <feature.icon className="text-white" size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {feature.description}
          </p>
        </motion.div>
      </div>

      <div className={feature.align === "right" ? "md:col-start-1 md:row-start-1" : ""}>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative aspect-video rounded-2xl gradient-glow border border-border overflow-hidden"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <feature.icon className="text-primary opacity-20" size={120} />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Features;
