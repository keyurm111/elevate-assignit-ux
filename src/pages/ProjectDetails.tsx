import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { 
  ArrowLeft, 
  ExternalLink, 
  Github, 
  Calendar, 
  Users, 
  Clock, 
  Tag,
  CheckCircle,
  Star,
  Award,
  TrendingUp,
  Shield,
  Zap,
  Globe,
  Code,
  Database,
  Cloud,
  Smartphone,
  Monitor
} from "lucide-react";
import { Button } from "@/components/ui/button";

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  
  // Sample project data - in a real app, this would come from an API
  const projects = [
    {
      id: 1,
      title: "AI-Powered E-commerce Platform",
      description: "Built a comprehensive e-commerce solution with AI-driven product recommendations, automated inventory management, and intelligent customer support.",
      longDescription: "This revolutionary e-commerce platform leverages cutting-edge AI technology to transform the online shopping experience. Our solution combines machine learning algorithms with advanced data analytics to provide personalized product recommendations, optimize inventory management, and deliver exceptional customer service through intelligent automation.",
      image: "/laptop.png",
      category: "E-commerce",
      technologies: ["React", "Node.js", "AI/ML", "MongoDB", "AWS", "TensorFlow", "Redis", "Docker"],
      client: "TechRetail Inc.",
      duration: "6 months",
      teamSize: "8 developers",
      year: "2024",
      status: "Completed",
      budget: "$150,000",
      features: [
        "AI product recommendations with 95% accuracy",
        "Automated inventory management system",
        "Real-time analytics dashboard",
        "Multi-vendor marketplace support",
        "Mobile-responsive design",
        "Advanced search with AI filtering",
        "Automated customer support chatbot",
        "Dynamic pricing optimization"
      ],
      challenges: [
        "Integrating multiple AI models for recommendation engine",
        "Handling high-volume traffic during peak seasons",
        "Ensuring data privacy and security compliance",
        "Optimizing performance for mobile devices"
      ],
      solutions: [
        "Implemented microservices architecture for scalability",
        "Used Redis for caching and session management",
        "Applied advanced encryption for data protection",
        "Optimized images and implemented lazy loading"
      ],
      results: "Increased sales by 45% and reduced operational costs by 30%",
      metrics: {
        salesIncrease: "45%",
        costReduction: "30%",
        userSatisfaction: "98%",
        pageLoadTime: "1.2s",
        uptime: "99.9%"
      },
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
      caseStudy: "This project demonstrates how AI can revolutionize e-commerce by providing personalized experiences and automated operations.",
      testimonials: [
        {
          quote: "The AI recommendations have transformed our conversion rates. We've seen a 45% increase in sales since implementation.",
          author: "Sarah Johnson",
          role: "CEO, TechRetail Inc.",
          avatar: "/blog.png"
        }
      ],
      gallery: [
        "/laptop.png",
        "/blog.png",
        "/laptop.png",
        "/blog.png"
      ]
    },
    {
      id: 2,
      title: "Enterprise AI Automation Suite",
      description: "Developed a comprehensive AI automation platform for enterprise clients, featuring workflow automation, document processing, and intelligent data analysis.",
      longDescription: "This enterprise-grade AI automation suite revolutionizes how large organizations handle repetitive tasks and process documents. Built with scalability and security in mind, it integrates seamlessly with existing enterprise systems while providing powerful AI-driven automation capabilities.",
      image: "/blog.png",
      category: "AI Automation",
      technologies: ["Python", "TensorFlow", "Docker", "Kubernetes", "PostgreSQL", "FastAPI", "Celery", "Elasticsearch"],
      client: "Global Corp",
      duration: "8 months",
      teamSize: "12 developers",
      year: "2024",
      status: "Completed",
      budget: "$300,000",
      features: [
        "Workflow automation engine with drag-and-drop interface",
        "Advanced document processing with OCR and NLP",
        "Real-time data analytics and reporting",
        "Custom integration APIs for enterprise systems",
        "Scalable cloud architecture with auto-scaling",
        "Role-based access control and security",
        "Audit trails and compliance reporting",
        "Multi-tenant architecture support"
      ],
      challenges: [
        "Processing millions of documents with high accuracy",
        "Integrating with legacy enterprise systems",
        "Ensuring data security and compliance",
        "Scaling to handle peak workloads"
      ],
      solutions: [
        "Implemented distributed processing with Celery",
        "Created comprehensive API layer for integrations",
        "Applied enterprise-grade security protocols",
        "Used Kubernetes for container orchestration"
      ],
      results: "Reduced manual processing time by 80% and improved accuracy by 95%",
      metrics: {
        timeReduction: "80%",
        accuracyImprovement: "95%",
        documentsProcessed: "10M+",
        costSavings: "$2M annually",
        userAdoption: "98%"
      },
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
      caseStudy: "This project showcases how AI automation can transform enterprise operations while maintaining security and compliance standards.",
      testimonials: [
        {
          quote: "The automation suite has revolutionized our operations. We've saved millions in manual processing costs.",
          author: "Michael Chen",
          role: "CTO, Global Corp",
          avatar: "/laptop.png"
        }
      ],
      gallery: [
        "/blog.png",
        "/laptop.png",
        "/blog.png",
        "/laptop.png"
      ]
    }
  ];

  const project = projects.find(p => p.id === parseInt(id || '0'));

  if (!project) {
    return (
      <div className="min-h-screen pt-16 bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Project Not Found</h1>
          <p className="text-muted-foreground mb-8">The project you're looking for doesn't exist.</p>
          <Link to="/portfolio">
            <Button>Back to Portfolio</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI Automation': return <Zap className="w-6 h-6" />;
      case 'Web Development': return <Globe className="w-6 h-6" />;
      case 'Mobile Apps': return <Smartphone className="w-6 h-6" />;
      case 'Cloud Solutions': return <Cloud className="w-6 h-6" />;
      case 'ERP Systems': return <Database className="w-6 h-6" />;
      case 'E-commerce': return <Monitor className="w-6 h-6" />;
      default: return <Code className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen pt-16 bg-background">
      {/* Back Button */}
      <div className="container mx-auto px-6 lg:px-20 py-6">
        <Link to="/portfolio">
          <Button variant="outline" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Button>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="py-12">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Project Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                    {getCategoryIcon(project.category)}
                  </div>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                    {project.category}
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                  {project.title}
                </h1>

                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  {project.longDescription}
                </p>

                {/* Project Meta */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <Calendar className="w-4 h-4" />
                      <span>Year</span>
                    </div>
                    <div className="font-semibold text-foreground">{project.year}</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <Clock className="w-4 h-4" />
                      <span>Duration</span>
                    </div>
                    <div className="font-semibold text-foreground">{project.duration}</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <Users className="w-4 h-4" />
                      <span>Team</span>
                    </div>
                    <div className="font-semibold text-foreground">{project.teamSize}</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <Award className="w-4 h-4" />
                      <span>Status</span>
                    </div>
                    <div className="font-semibold text-green-600">{project.status}</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Live Project
                    </Button>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button variant="outline" className="w-full">
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </Button>
                  </a>
                </div>
              </motion.div>

              {/* Project Image */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Results */}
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
                Project Results
              </h2>
              <p className="text-xl text-muted-foreground">
                The impact of our work speaks for itself
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {Object.entries(project.metrics).map(([key, value], index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="text-3xl font-bold text-primary mb-2">{value}</div>
                  <div className="text-sm text-muted-foreground capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features & Challenges */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Features */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-6">Key Features</h3>
                <div className="space-y-4">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Challenges & Solutions */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-6">Challenges & Solutions</h3>
                <div className="space-y-6">
                  {project.challenges.map((challenge, index) => (
                    <div key={index} className="border-l-4 border-red-500 pl-4">
                      <div className="font-semibold text-foreground mb-2">Challenge</div>
                      <div className="text-muted-foreground mb-3">{challenge}</div>
                      <div className="font-semibold text-foreground mb-2">Solution</div>
                      <div className="text-muted-foreground">{project.solutions[index]}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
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
                Technologies Used
              </h2>
              <p className="text-xl text-muted-foreground">
                Built with modern, scalable technologies
              </p>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-4">
              {project.technologies.map((tech, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="px-4 py-2 bg-white text-foreground rounded-full shadow-sm hover:shadow-md transition-shadow"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonial */}
      {project.testimonials && project.testimonials.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-6 lg:px-20">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <div className="text-center">
                  <div className="flex justify-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-xl text-muted-foreground mb-6 italic">
                    "{project.testimonials[0].quote}"
                  </blockquote>
                  <div className="flex items-center justify-center gap-4">
                    <img
                      src={project.testimonials[0].avatar}
                      alt={project.testimonials[0].author}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="text-left">
                      <div className="font-semibold text-foreground">{project.testimonials[0].author}</div>
                      <div className="text-sm text-muted-foreground">{project.testimonials[0].role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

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
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's work together to bring your vision to life with cutting-edge technology and innovative solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors">
                    Start Your Project
                  </Button>
                </Link>
                <Link to="/portfolio">
                  <Button variant="outline" className="px-8 py-4 rounded-full font-semibold text-lg">
                    View More Projects
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetails;
