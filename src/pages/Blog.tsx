import { motion } from "framer-motion";
import { useState } from "react";
import { Calendar, Clock, User, ArrowRight, Search, Tag, Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showCategories, setShowCategories] = useState(false);

  const categories = ["All", "AI Automation", "Web Development", "Cloud Solutions", "ERP Systems", "Business Tips", "Technology"];

  const popularResources = [
    {
      id: 1,
      title: "SuperProfile vs Linktree: Best Link-in-Bio Tool in 2025",
      readTime: "5 minutes",
      fullTitle: "SuperProfile vs Linktree: Best Link-in-Bio Tool in 2025",
      background: "bg-gradient-to-br from-blue-600 to-blue-700",
      image: "/blog.png",
      icon: "🐦",
      category: "Technology",
      excerpt: "Compare the top link-in-bio tools and discover which one is best for your business in 2025.",
      author: "Sarah Johnson",
      date: "2024-01-15",
      topText: "TECHNOLOGY",
      topSubtext: "by xDev"
    },
    {
      id: 2,
      title: "Top Instagram Makeup Influencers",
      readTime: "5 minutes", 
      fullTitle: "Top Instagram Makeup Influencers 2025",
      background: "bg-gradient-to-br from-pink-500 to-pink-600",
      image: "/laptop.png",
      icon: "✨",
      category: "Business Tips",
      excerpt: "Discover the most influential makeup artists and beauty content creators on Instagram.",
      author: "Emily Chen",
      date: "2024-01-12",
      topText: "BUSINESS TIPS",
      topSubtext: "by xDev"
    },
    {
      id: 3,
      title: "Top Instagram Skincare Influencers",
      readTime: "5 minutes",
      fullTitle: "Top Instagram Skincare Influencers 2025", 
      background: "bg-gradient-to-br from-yellow-400 to-yellow-500",
      image: "/blog.png",
      icon: "⭐",
      category: "Business Tips",
      excerpt: "Meet the skincare experts and dermatologists who are shaping beauty trends on social media.",
      author: "Lisa Park",
      date: "2024-01-10",
      topText: "BUSINESS TIPS",
      topSubtext: "by xDev"
    }
  ];

  const blogPosts = [
    {
      id: 4,
      title: "The Future of AI Automation in Business Operations",
      excerpt: "Discover how AI automation is revolutionizing business processes and increasing efficiency across industries.",
      author: "Michael Rodriguez",
      date: "2024-01-08",
      readTime: "6 min read",
      category: "AI Automation",
      image: "/blog.png",
      tags: ["AI", "Automation", "Business", "Technology"],
      background: "bg-gradient-to-br from-purple-600 to-purple-700",
      icon: "🤖",
      topText: "AI AUTOMATION",
      topSubtext: "by xDev"
    },
    {
      id: 5,
      title: "Building Scalable Web Applications with Modern Technologies",
      excerpt: "Learn the best practices for creating web applications that can handle millions of users and scale seamlessly.",
      author: "David Chen",
      date: "2024-01-05",
      readTime: "8 min read",
      category: "Web Development",
      image: "/laptop.png",
      tags: ["Web Development", "Scalability", "React", "Node.js"],
      background: "bg-gradient-to-br from-green-600 to-green-700",
      icon: "💻",
      topText: "WEB DEVELOPMENT",
      topSubtext: "by xDev"
    },
    {
      id: 6,
      title: "Cloud Migration Strategies: A Complete Guide",
      excerpt: "Everything you need to know about migrating your infrastructure to the cloud safely and efficiently.",
      author: "Alex Thompson",
      date: "2024-01-03",
      readTime: "7 min read",
      category: "Cloud Solutions",
      image: "/blog.png",
      tags: ["Cloud", "Migration", "AWS", "Azure"],
      background: "bg-gradient-to-br from-blue-500 to-blue-600",
      icon: "☁️",
      topText: "CLOUD SOLUTIONS",
      topSubtext: "by xDev"
    },
    {
      id: 7,
      title: "ERP System Implementation: Best Practices and Common Pitfalls",
      excerpt: "A comprehensive guide to successfully implementing ERP systems in your organization.",
      author: "Jennifer Watson",
      date: "2024-01-01",
      readTime: "9 min read",
      category: "ERP Systems",
      image: "/laptop.png",
      tags: ["ERP", "Implementation", "Business Process", "ROI"],
      background: "bg-gradient-to-br from-orange-600 to-orange-700",
      icon: "📊",
      topText: "ERP SYSTEMS",
      topSubtext: "by xDev"
    },
    {
      id: 8,
      title: "10 Essential Business Tips for Digital Transformation",
      excerpt: "Practical advice for businesses looking to embrace digital transformation and stay competitive.",
      author: "Robert Kim",
      date: "2023-12-28",
      readTime: "5 min read",
      category: "Business Tips",
      image: "/blog.png",
      tags: ["Digital Transformation", "Business Strategy", "Innovation"],
      background: "bg-gradient-to-br from-teal-600 to-teal-700",
      icon: "💡",
      topText: "BUSINESS TIPS",
      topSubtext: "by xDev"
    },
    {
      id: 9,
      title: "The Role of Machine Learning in Modern Web Applications",
      excerpt: "How machine learning is being integrated into web applications to create smarter, more personalized experiences.",
      author: "Maria Garcia",
      date: "2023-12-25",
      readTime: "10 min read",
      category: "Technology",
      image: "/laptop.png",
      tags: ["Machine Learning", "Web Development", "AI", "Personalization"],
      background: "bg-gradient-to-br from-indigo-600 to-indigo-700",
      icon: "🧠",
      topText: "TECHNOLOGY",
      topSubtext: "by xDev"
    }
  ];

  const allPosts = [...popularResources, ...blogPosts];
  const filteredPosts = allPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (post.excerpt && post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-16 bg-background">
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-gray-900"
            >
              Our{" "}
              <span 
                className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-5xl md:text-6xl font-light italic"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Blog
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
            >
              Insights, tips, and expert advice on technology, business, and digital transformation
            </motion.p>

            {/* Search and Filter */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-3 rounded-xl border-gray-200 focus:border-primary focus:ring-primary"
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
                  <ChevronDown className="w-4 h-4" />
                </Button>
                {showCategories && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          setSelectedCategory(category);
                          setShowCategories(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl ${
                          selectedCategory === category ? 'bg-primary text-white' : 'text-gray-700'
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

      {/* Popular Resources Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl font-bold text-gray-900 mb-12 text-center"
            >
              Popular resources
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {popularResources.map((resource, index) => (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-5 group cursor-pointer flex flex-col"
                >
                  <Link to={`/blog/${resource.id}`} className="block">
                  {/* Card Image Section */}
                  <div className="w-full h-30 rounded-xl mb-4 relative overflow-hidden">
                    <img
                      src={resource.image}
                      alt={resource.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Overlay with icon */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="text-white text-3xl opacity-90">
                        {resource.icon}
                      </div>
                    </div>
                  </div>

                  {/* Card Content Section */}
                  <div className="flex-grow flex flex-col">
                    {/* Title */}
                    <h4 className="text-gray-900 font-bold text-lg mb-2 leading-tight">
                      {resource.fullTitle}
                    </h4>

                    {/* Description */}
                    <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                      {resource.excerpt}
                    </p>

                    {/* Call-to-Action Button */}
                    <div className="text-gray-500 hover:text-gray-700 font-semibold text-sm transition-colors">
                      Read More →
                    </div>
                  </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Articles Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Latest Articles
              </h3>
              <p className="text-gray-600">
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.slice(3).map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-5 group cursor-pointer flex flex-col"
                >
                  <Link to={`/blog/${post.id}`} className="block">
                  {/* Card Image Section */}
                  <div className="w-full h-30 rounded-xl mb-4 relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Overlay with icon */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="text-white text-3xl opacity-90">
                        {post.icon}
                      </div>
                    </div>
                  </div>

                  {/* Card Content Section */}
                  <div className="flex-grow flex flex-col">
                    {/* Title */}
                    <h4 className="text-gray-900 font-bold text-lg mb-2 leading-tight">
                      {post.title}
                    </h4>

                    {/* Description */}
                    <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                      {post.excerpt}
                    </p>

                    {/* Call-to-Action Button */}
                    <div className="text-gray-500 hover:text-gray-700 font-semibold text-sm transition-colors">
                      Read More →
                    </div>
                  </div>
                  </Link>
                </motion.article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center py-12"
              >
                <div className="text-gray-400 mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No articles found</h3>
                <p className="text-gray-500">Try adjusting your search terms or category filter</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Stay Updated
              </h3>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Get the latest insights, tips, and industry news delivered straight to your inbox
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-xl border-white/20 bg-white/10 text-white placeholder:text-white/70 focus:border-white focus:ring-white"
                />
                <Button className="bg-white text-primary hover:bg-blue-50 px-8 py-3 rounded-xl font-medium">
                  Subscribe
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
