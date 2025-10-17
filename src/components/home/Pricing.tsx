import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Pricing = () => {

  const plans = [
    {
      name: "Standard",
      price: "$1000",
      period: "",
      description: "Perfect for small teams getting started",
      features: [
        "Task Management",
        "Attendance",
        "Expense Management",
        "User Management",
        "Document Vault",
        "Mobile Support",
      ],
    },
    {
      name: "Premium",
      price: "$1500",
      period: "",
      description: "For growing teams with advanced needs",
      features: [
        "Task Management",
        "Attendance",
        "Expense Management",
        "User Management",
        "Document Vault",
        "Mobile Support",
        "AI Support",
        "Portfolio Editable Website",
      ],
    },
    {
      name: "Custom",
      price: "Book a Call",
      period: "",
      description: "Tailored solutions for large organizations",
      features: [
        "Task Management",
        "Attendance",
        "Expense Management",
        "User Management",
        "Document Vault",
        "Mobile Support",
        "AI Support",
        "Portfolio Editable Website",
        "Features according to client",
      ],
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Simple,{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-5xl md:text-7xl font-light italic" style={{ fontFamily: 'Playfair Display, serif' }}>
              Transparent Pricing
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Choose the perfect plan for your team
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={index === 1 ? "transform scale-110 z-10" : ""}
            >
              <Card
                className={`p-6 h-full flex flex-col backdrop-blur-xl border shadow-lg hover:shadow-xl transition-all duration-300 ${
                  index === 1 
                    ? "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-300 shadow-blue-200/50" 
                    : "bg-white/80 border-white/20 border-border"
                }`}
              >
                <h3 className="text-xl font-bold mb-2 text-foreground">{plan.name}</h3>
                <p className="text-muted-foreground mb-4 text-sm">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground text-base">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-6 flex-grow">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="text-primary shrink-0 mt-0.5" size={16} />
                      <span className="text-xs text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/demo">
                  <Button
                    className={`w-full py-2 text-sm font-semibold rounded-xl transition-all duration-300 ${
                      index === 1
                        ? "bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:scale-105"
                        : "bg-white text-foreground border-2 border-border hover:border-primary/30 hover:bg-primary/5"
                    }`}
                  >
                    {plan.name === "Custom" ? "Book a Call" : "Get Started"}
                  </Button>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
