import { motion } from "framer-motion";
import { CheckCircle2, Zap, TrendingUp, Users, Receipt, Clock } from "lucide-react";

const HighlightStrip = () => {
  const highlights = [
    { icon: Zap, text: "Task Automation" },
    { icon: Receipt, text: "Expense Tracking" },
    { icon: CheckCircle2, text: "AI Invoicing" },
    { icon: Clock, text: "Attendance Sync" },
    { icon: TrendingUp, text: "Analytics" },
    { icon: Users, text: "Team Management" },
  ];

  // Duplicate for seamless loop
  const duplicatedHighlights = [...highlights, ...highlights];

  return (
    <section className="py-12 border-y border-border bg-secondary/30 overflow-hidden">
      <div className="relative">
        <motion.div
          animate={{ x: [0, -50 * highlights.length] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-12"
        >
          {duplicatedHighlights.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 whitespace-nowrap"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <item.icon className="text-primary" size={20} />
              </div>
              <span className="text-lg font-medium">{item.text}</span>
              <span className="text-primary mx-6">•</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HighlightStrip;
