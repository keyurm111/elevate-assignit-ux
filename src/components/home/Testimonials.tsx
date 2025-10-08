import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechCorp",
      company: "TechCorp",
      rating: 5,
      text: "Assign It transformed how we manage our operations. The AI features are game-changing, and our productivity has increased by 40%.",
    },
    {
      name: "Michael Chen",
      role: "Operations Manager",
      company: "Global Solutions",
      rating: 5,
      text: "The expense tracking and reporting features alone have saved us countless hours. The platform is intuitive and powerful.",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of HR",
      company: "Innovation Labs",
      rating: 5,
      text: "Managing our team hierarchy and permissions has never been easier. The system scales perfectly with our growing organization.",
    },
    {
      name: "David Park",
      role: "Finance Director",
      company: "Enterprise Co",
      rating: 5,
      text: "The AI invoice generation saves us hours every week. Integration with our existing tools was seamless.",
    },
  ];

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Loved by{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Teams Worldwide
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what our customers have to say about Assign It
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            animate={{ x: [-20, -50, -20] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-6"
          >
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <Card
                key={index}
                className="glass p-6 min-w-[350px] shadow-glass border border-border hover:border-primary/40 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="text-yellow-500 fill-yellow-500" size={16} />
                  ))}
                </div>
                <p className="text-sm mb-6 leading-relaxed">{testimonial.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full gradient-accent flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    <p className="text-xs text-primary">{testimonial.company}</p>
                  </div>
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
