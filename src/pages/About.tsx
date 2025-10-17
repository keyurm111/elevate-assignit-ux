import { motion } from "framer-motion";
import { Target, Zap, Heart, Users, Award, Globe, TrendingUp, ArrowRight, CheckCircle, Star, Brain, Shield, Rocket, Clock, DollarSign, Settings, BarChart3, Zap as ZapIcon } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Brain,
      title: "Driving Innovation Forward",
      description: "We embrace cutting-edge AI to create smarter, more efficient automation solutions."
    },
    {
      icon: Shield,
      title: "Committed to Integrity & Trust",
      description: "Trust and transparency are at the core of everything we do for our clients."
    },
    {
      icon: Rocket,
      title: "Empowering Business Growth",
      description: "We help businesses scale faster with AI-driven efficiency, reducing manual tasks and unlocking new opportunities."
    },
    {
      icon: Heart,
      title: "Putting Customers First",
      description: "Your success is our priority—we build solutions that truly make an impact."
    },
  ];

  const stats = [
    { number: "150+", label: "Businesses", description: "Companies have streamlined their workflows with xDev's AI solutions." },
    { number: "1M+", label: "Hours", description: "Reducing manual work and boosting productivity through automation." },
    { number: "95%", label: "Faster", description: "Clients see improved efficiency within the first three months of usage." }
  ];

  const team = [
    {
      name: "Alex Carter",
      role: "Co-Founder & AI Strategist",
      image: "https://i.pravatar.cc/150?img=1"
    },
    {
      name: "Sophia Nguyen",
      role: "Head of Automation Engineering",
      image: "https://i.pravatar.cc/150?img=2"
    },
    {
      name: "Ryan Mitchell",
      role: "Lead Data Scientist",
      image: "https://i.pravatar.cc/150?img=3"
    }
  ];

  const manualWorkProblems = [
    "Prone to Human Errors",
    "Limited by Work Hours",
    "High Labor Costs & Overhead",
    "Slow & Time-Consuming Tasks",
    "Disconnected & Repetitive Work",
    "Inconsistent & Dependent on Workforce"
  ];

  const aiSolutions = [
    "Smart, AI-Driven Decisions",
    "24/7 Automated Workflows",
    "Scalable & Cost-Effective",
    "Instant Data Processing",
    "Seamless System Integration",
    "Consistent & Reliable Output"
  ];

  const faqs = [
    {
      question: "How can AI automation help my business?",
      answer: "AI automation can streamline your workflows, reduce manual errors, and boost productivity by handling repetitive tasks 24/7."
    },
    {
      question: "Is AI automation difficult to integrate?",
      answer: "Not at all! Our solutions are designed for easy integration with your existing systems and require minimal technical knowledge."
    },
    {
      question: "What industries can benefit from AI automation?",
      answer: "Almost every industry can benefit from AI automation, including healthcare, finance, e-commerce, manufacturing, and professional services."
    },
    {
      question: "Do I need technical knowledge to use AI automation?",
      answer: "No technical knowledge required. Our user-friendly interface makes it easy for anyone to set up and manage AI automation workflows."
    },
    {
      question: "What kind of support do you offer?",
      answer: "We provide comprehensive support including setup assistance, training, and ongoing maintenance to ensure your success."
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-background">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6">
                Helping Businesses{" "}
                <span 
                  className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-5xl md:text-7xl font-light italic"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Grow
                </span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-8">
                xDev helps businesses streamline operations and grow faster with AI-powered automation.
              </p>

              <div className="text-sm text-muted-foreground">
                Over 50+ businesses trust us
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                Who We Are
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                xDev is a team of innovators dedicated to making AI automation simple and effective. 
                We help businesses streamline workflows, boost efficiency, and scale with smart, AI-driven solutions.
              </p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="text-4xl font-bold text-primary mb-4">{stat.number}</div>
                  <div className="text-xl font-semibold text-foreground mb-3">{stat.label}</div>
                  <div className="text-muted-foreground">{stat.description}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                The Values Behind xDev
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our values shape everything we do at xDev. From innovation to integrity, we're committed to 
                building AI solutions that empower businesses and drive real impact.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 group"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section - Manual vs AI Comparison */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                What makes us stand out in the industry
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Discover how our innovative strategies, data-driven approach, and commitment to results set us apart from the competition
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Manual Work Problems */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border-l-4 border-red-500"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Manual Work</h3>
                </div>
                <div className="space-y-4">
                  {manualWorkProblems.map((problem, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
                      <span className="text-muted-foreground">{problem}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* AI Solutions */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border-l-4 border-primary"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <ZapIcon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">xDev AI Automation</h3>
                </div>
                <div className="space-y-4">
                  {aiSolutions.map((solution, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                      <span className="text-muted-foreground">{solution}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                Meet the Minds Behind xDev
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We bring together technology and strategy to create smarter automation solutions.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full object-cover mx-auto group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{member.name}</h3>
                  <p className="text-primary font-semibold">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                We've Got the Answers You're Looking For
              </h2>
              <p className="text-xl text-muted-foreground">
                Quick answers to your AI automation questions.
              </p>
            </motion.div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <h3 className="text-lg font-semibold text-foreground mb-3">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                Let AI do the Work so you can{" "}
                <span 
                  className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-5xl md:text-6xl font-light italic"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Scale Faster
                </span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Book a Call Today and Start Automating
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors flex items-center gap-2 mx-auto shadow-lg hover:shadow-xl"
              >
                Book a free call
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
