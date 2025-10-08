import { motion } from "framer-motion";
import { Target, Zap, Heart, Users } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "We're committed to simplifying business management for teams worldwide.",
    },
    {
      icon: Zap,
      title: "Innovation First",
      description: "Leveraging cutting-edge AI technology to solve real business challenges.",
    },
    {
      icon: Heart,
      title: "Customer Success",
      description: "Your success is our success. We're here to support you every step of the way.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Building tools that bring teams together and enhance productivity.",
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
              About{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Assign It
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Transforming business management with intelligent automation
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Assign It was born from a simple observation: businesses were drowning in manual tasks, 
                  using disconnected tools, and struggling to maintain visibility across their operations.
                </p>
                <p>
                  We set out to create a unified platform that combines the power of artificial intelligence 
                  with intuitive design to solve real business challenges. Today, we're proud to serve 
                  thousands of teams worldwide, helping them work smarter and achieve more.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-lg text-muted-foreground">
                To empower every organization with intelligent tools that make work effortless, 
                enabling teams to focus on what truly matters: innovation, growth, and success.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Values</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass p-6 rounded-xl shadow-glass"
                  >
                    <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center mb-4">
                      <value.icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 gradient-glow">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join Us on This Journey
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We're just getting started, and we'd love to have you with us.
            </p>
            <div className="glass inline-block px-8 py-4 rounded-xl">
              <p className="text-2xl font-bold">10,000+</p>
              <p className="text-muted-foreground">Teams using Assign It</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
