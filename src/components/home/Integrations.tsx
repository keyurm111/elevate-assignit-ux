import { motion } from "framer-motion";

const Integrations = () => {
  const integrations = [
    { name: "Slack", logo: "S" },
    { name: "Google Workspace", logo: "G" },
    { name: "Microsoft Teams", logo: "T" },
    { name: "Excel", logo: "E" },
    { name: "Salesforce", logo: "SF" },
    { name: "Zoom", logo: "Z" },
    { name: "Jira", logo: "J" },
    { name: "Dropbox", logo: "D" },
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
            Seamless{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Integrations
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect with the tools your team already uses
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {integrations.map((integration, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="glass p-8 rounded-2xl flex flex-col items-center justify-center aspect-square shadow-glass hover:shadow-xl transition-all hover:border-primary/40 border border-transparent cursor-pointer"
            >
              <div className="w-16 h-16 rounded-xl gradient-accent flex items-center justify-center mb-3 glow-blue-sm text-white text-2xl font-bold">
                {integration.logo}
              </div>
              <p className="text-sm font-medium text-center">{integration.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Integrations;
