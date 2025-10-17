import { motion } from "framer-motion";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";

const BlogPreview = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI Automation in Business Operations",
      excerpt: "Discover how AI automation is revolutionizing business processes and increasing efficiency across industries.",
      author: "Michael Rodriguez",
      date: "2024-01-08",
      readTime: "6 min read",
      category: "AI Automation",
      image: "/blog.png",
      tags: ["AI", "Automation", "Business"]
    },
    {
      id: 2,
      title: "Building Scalable Web Applications with Modern Technologies",
      excerpt: "Learn the best practices for creating web applications that can handle millions of users and scale seamlessly.",
      author: "David Chen",
      date: "2024-01-05",
      readTime: "8 min read",
      category: "Web Development",
      image: "/laptop.png",
      tags: ["Web Development", "Scalability", "React"]
    },
    {
      id: 3,
      title: "Cloud Migration Strategies: A Complete Guide",
      excerpt: "Everything you need to know about migrating your infrastructure to the cloud safely and efficiently.",
      author: "Alex Thompson",
      date: "2024-01-03",
      readTime: "7 min read",
      category: "Cloud Solutions",
      image: "/blog.png",
      tags: ["Cloud", "Migration", "AWS"]
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >

            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Stay Ahead with Our{" "}
              <span 
                className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-4xl md:text-5xl font-light italic"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Expert Blog
              </span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Get the latest insights, tips, and expert advice on technology, business, and digital transformation
            </p>
          </motion.div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border border-border hover:border-primary/20"
              >
                {/* Image */}
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Category Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Read More Button */}
                  <button className="w-full bg-primary hover:bg-primary/90 text-white py-3 px-6 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg">
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors flex items-center gap-2 mx-auto shadow-lg hover:shadow-xl"
            >
              View All Articles
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
