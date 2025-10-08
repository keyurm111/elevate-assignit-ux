import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

const Demo = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    employees: "",
    phone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Demo request received! We'll contact you within 24 hours.");
    setFormData({ name: "", email: "", company: "", employees: "", phone: "" });
  };

  const benefits = [
    "Personalized demo tailored to your needs",
    "See all features in action",
    "Get answers to your questions",
    "No commitment required",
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
              Schedule Your{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Free Demo
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              See how Assign It can transform your business operations
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass p-8 rounded-2xl shadow-glass">
                <h2 className="text-2xl font-bold mb-6">Request Access</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="glass"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Work Email *</label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@company.com"
                      className="glass"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Company *</label>
                    <Input
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Your Company"
                      className="glass"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Number of Employees *</label>
                    <Input
                      required
                      value={formData.employees}
                      onChange={(e) => setFormData({ ...formData, employees: e.target.value })}
                      placeholder="e.g., 50-100"
                      className="glass"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 123-4567"
                      className="glass"
                    />
                  </div>
                  <Button type="submit" variant="hero" size="lg" className="w-full">
                    Schedule Demo
                  </Button>
                </form>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-6">What to Expect</h2>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={24} />
                      <span className="text-lg">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="glass p-6 rounded-xl">
                <h3 className="font-semibold mb-4 text-lg">Demo Details</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p>⏱️ Duration: 30-45 minutes</p>
                  <p>👥 Personalized to your use case</p>
                  <p>💬 Live Q&A session included</p>
                  <p>📊 Custom ROI analysis available</p>
                </div>
              </div>

              <div className="gradient-accent p-6 rounded-xl text-white">
                <h3 className="font-semibold mb-2">Ready to Get Started?</h3>
                <p className="text-white/90 text-sm">
                  Join thousands of teams already using Assign It to streamline their operations and boost productivity.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Demo;
