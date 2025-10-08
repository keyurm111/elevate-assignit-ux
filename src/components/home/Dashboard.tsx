import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Users, Clock } from "lucide-react";

const Dashboard = () => {
  return (
    <section className="py-24 gradient-glow overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Your Command{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Center
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get a complete overview of your business operations at a glance
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto perspective-1000"
        >
          <div className="glass rounded-3xl p-8 shadow-glass border-2 border-primary/20 transform hover:scale-105 transition-transform duration-500">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
              <h3 className="text-2xl font-bold">Dashboard Overview</h3>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
            </div>

            {/* Dashboard Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { icon: BarChart3, label: "Tasks", value: "248", color: "text-blue-500" },
                { icon: TrendingUp, label: "Expenses", value: "$12.4K", color: "text-green-500" },
                { icon: Users, label: "Team", value: "42", color: "text-purple-500" },
                { icon: Clock, label: "Hours", value: "1,240", color: "text-orange-500" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-secondary/50 rounded-xl p-4"
                >
                  <stat.icon className={`${stat.color} mb-2`} size={24} />
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Chart Placeholder */}
            <div className="h-64 bg-secondary/30 rounded-xl flex items-center justify-center relative overflow-hidden">
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/20 to-primary/10"
              />
              <div className="relative z-10 text-center">
                <BarChart3 className="text-primary mx-auto mb-4" size={48} />
                <p className="text-muted-foreground">Real-time Analytics</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Dashboard;
