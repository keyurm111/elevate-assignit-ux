import { motion } from "framer-motion";
import { Crown, Shield, Users2, UserCog, User } from "lucide-react";

const Hierarchy = () => {
  const levels = [
    { icon: Crown, name: "SuperAdmin", color: "from-yellow-500 to-orange-500", desc: "Full system control" },
    { icon: Shield, name: "Admin", color: "from-red-500 to-pink-500", desc: "Administrative access" },
    { icon: Users2, name: "HOD", color: "from-purple-500 to-indigo-500", desc: "Department management" },
    { icon: UserCog, name: "Manager", color: "from-blue-500 to-cyan-500", desc: "Team oversight" },
    { icon: User, name: "Member", color: "from-green-500 to-emerald-500", desc: "Team contributor" },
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
            Organizational{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Hierarchy
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Define clear roles and permissions across your organization
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connecting Lines */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-accent/50 to-primary/50 -translate-x-1/2" />

            <div className="space-y-8">
              {levels.map((level, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="glass p-6 rounded-xl inline-block shadow-glass hover:shadow-xl transition-shadow"
                    >
                      <h3 className="text-2xl font-bold mb-2">{level.name}</h3>
                      <p className="text-muted-foreground">{level.desc}</p>
                    </motion.div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${level.color} flex items-center justify-center shadow-lg z-10 relative`}
                  >
                    <level.icon className="text-white" size={32} />
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className={`absolute inset-0 rounded-full bg-gradient-to-br ${level.color} opacity-30 blur-md`}
                    />
                  </motion.div>

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hierarchy;
