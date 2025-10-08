import { motion } from "framer-motion";
import { FileText, Receipt, Send, Brain } from "lucide-react";
import { Card } from "@/components/ui/card";

const AITools = () => {
  const tools = [
    {
      icon: FileText,
      title: "AI Blog Generator",
      description: "Create professional content in seconds",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Receipt,
      title: "AI Invoice Creator",
      description: "Generate accurate invoices instantly",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Send,
      title: "Bulk Invoice Sender",
      description: "Send hundreds of invoices at once",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Brain,
      title: "Smart Task Prioritizer",
      description: "AI-powered task organization",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section className="py-24 gradient-glow">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Assign It{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AI Suite
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Intelligent automation tools that work for you 24/7
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="group"
            >
              <Card className="p-6 h-full glass border-primary/20 hover:border-primary/40 transition-all duration-300 glow-blue-sm">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <tool.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2">{tool.title}</h3>
                <p className="text-muted-foreground">{tool.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AITools;
