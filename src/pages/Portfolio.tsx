import { motion } from "framer-motion";
import { ExternalLink, Github, Calendar, Users, ArrowRight, Filter, Search, Tag } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Portfolio = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showCategories, setShowCategories] = useState(false);

  const categories = ["All", "AI Automation", "Web Development", "Mobile Apps", "Cloud Solutions", "ERP Systems", "E-commerce"];

  const projects = [
    {
      id: 1,
      title: "AI-Powered E-commerce Platform",
      fullTitle: "AI-Powered E-commerce Platform",
      description: "Built a comprehensive e-commerce solution with AI-driven product recommendations, automated inventory management, and intelligent customer support.",
      image: "/laptop.png",
      category: "E-commerce",
      technologies: ["React", "Node.js", "AI/ML", "MongoDB", "AWS"],
      client: "TechRetail Inc.",
      duration: "6 months",
      teamSize: "8 developers",
      year: "2024",
      features: [
        "AI product recommendations",
        "Automated inventory management",
        "Real-time analytics dashboard",
        "Multi-vendor support",
        "Mobile-responsive design"
      ],
      results: "Increased sales by 45% and reduced operational costs by 30%",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example"
    },
    {
      id: 2,
      title: "Enterprise AI Automation Suite",
      fullTitle: "Enterprise AI Automation Suite",
      description: "Developed a comprehensive AI automation platform for enterprise clients, featuring workflow automation, document processing, and intelligent data analysis.",
      image: "/blog.png",
      category: "AI Automation",
      technologies: ["Python", "TensorFlow", "Docker", "Kubernetes", "PostgreSQL"],
      client: "Global Corp",
      duration: "8 months",
      teamSize: "12 developers",
      year: "2024",
      features: [
        "Workflow automation engine",
        "Document processing AI",
        "Real-time data analytics",
        "Custom integration APIs",
        "Scalable cloud architecture"
      ],
      results: "Reduced manual processing time by 80% and improved accuracy by 95%",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example"
    },
    {
      id: 3,
      title: "Healthcare Management System",
      fullTitle: "Healthcare Management System",
      description: "Created a comprehensive healthcare management platform with patient records, appointment scheduling, and telemedicine capabilities.",
      image: "/laptop.png",
      category: "Web Development",
      technologies: ["Vue.js", "Laravel", "MySQL", "Redis", "Docker"],
      client: "MediCare Solutions",
      duration: "10 months",
      teamSize: "10 developers",
      year: "2023",
      features: [
        "Patient record management",
        "Appointment scheduling",
        "Telemedicine integration",
        "Prescription management",
        "HIPAA compliance"
      ],
      results: "Improved patient satisfaction by 60% and reduced administrative overhead by 40%",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example"
    },
    {
      id: 4,
      title: "Mobile Banking App",
      fullTitle: "Mobile Banking App",
      description: "Developed a secure mobile banking application with biometric authentication, real-time transactions, and AI-powered fraud detection.",
      image: "/blog.png",
      category: "Mobile Apps",
      technologies: ["React Native", "Node.js", "Blockchain", "AI/ML", "AWS"],
      client: "SecureBank",
      duration: "7 months",
      teamSize: "6 developers",
      year: "2023",
      features: [
        "Biometric authentication",
        "Real-time transactions",
        "AI fraud detection",
        "Investment tracking",
        "Secure messaging"
      ],
      results: "Achieved 99.9% uptime and reduced fraud incidents by 85%",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example"
    },
    {
      id: 5,
      title: "Cloud Migration & DevOps",
      fullTitle: "Cloud Migration & DevOps",
      description: "Led a complete cloud migration project for a Fortune 500 company, implementing CI/CD pipelines and containerization strategies.",
      image: "/laptop.png",
      category: "Cloud Solutions",
      technologies: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"],
      client: "Fortune Corp",
      duration: "5 months",
      teamSize: "15 developers",
      year: "2023",
      features: [
        "Multi-cloud architecture",
        "Automated CI/CD pipelines",
        "Container orchestration",
        "Infrastructure as Code",
        "Monitoring & alerting"
      ],
      results: "Reduced deployment time by 70% and infrastructure costs by 35%",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example"
    },
    {
      id: 6,
      title: "ERP System Implementation",
      fullTitle: "ERP System Implementation",
      description: "Designed and implemented a custom ERP system for manufacturing company with inventory management, production planning, and financial modules.",
      image: "/blog.png",
      category: "ERP Systems",
      technologies: ["Java", "Spring Boot", "Oracle", "Angular", "Microservices"],
      client: "Manufacturing Co.",
      duration: "12 months",
      teamSize: "20 developers",
      year: "2022",
      features: [
        "Inventory management",
        "Production planning",
        "Financial modules",
        "Supply chain tracking",
        "Custom reporting"
      ],
      results: "Streamlined operations and increased productivity by 50%",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example"
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
              <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
                <Tag className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-primary">
                  Our Portfolio
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6">
                Showcasing Our{" "}
                <span 
                  className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-5xl md:text-7xl font-light italic"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Best Work
                </span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Explore our portfolio of successful projects across various industries, 
                showcasing our expertise in AI automation, web development, and digital transformation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col md:flex-row gap-4"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-3 rounded-xl border-border focus:border-primary focus:ring-primary"
                />
              </div>
              <div className="relative">
                <Button
                  variant="outline"
                  onClick={() => setShowCategories(!showCategories)}
                  className="px-4 py-3 rounded-xl flex items-center gap-2"
                >
                  <Filter className="w-4 h-4" />
                  {selectedCategory}
                  <ArrowRight className="w-4 h-4" />
                </Button>
                {showCategories && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-border z-50">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          setSelectedCategory(category);
                          setShowCategories(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-sm hover:bg-muted first:rounded-t-xl last:rounded-b-xl ${
                          selectedCategory === category ? 'bg-primary text-white' : 'text-foreground'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-5 group cursor-pointer flex flex-col"
                >
                  <Link to={`/portfolio/${project.id}`} className="block">
                    {/* Card Image Section */}
                    <div className="w-full h-30 rounded-xl mb-4 relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {/* Overlay with category */}
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <div className="text-white text-2xl font-bold opacity-90">
                          {project.category}
                        </div>
                      </div>
                    </div>

                    {/* Card Content Section */}
                    <div className="flex-grow flex flex-col">
                      {/* Title */}
                      <h4 className="text-gray-900 font-bold text-lg mb-2 leading-tight">
                        {project.fullTitle}
                      </h4>

                      {/* Description */}
                      <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                        {project.description}
                      </p>

                      {/* Call-to-Action Button */}
                      <div className="text-gray-500 hover:text-gray-700 font-semibold text-sm transition-colors">
                        View Project →
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center py-12"
              >
                <div className="text-muted-foreground mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No projects found</h3>
                <p className="text-muted-foreground">Try adjusting your search terms or category filter</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Impact in Numbers
              </h2>
              <p className="text-xl text-muted-foreground">
                The results speak for themselves
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "50+", label: "Projects Completed" },
                { number: "25+", label: "Happy Clients" },
                { number: "99%", label: "Client Satisfaction" },
                { number: "3+", label: "Years Experience" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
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
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Ready to Start Your Next Project?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's work together to bring your vision to life with cutting-edge technology and innovative solutions.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors flex items-center gap-2 mx-auto shadow-lg hover:shadow-xl"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
