import { motion } from "framer-motion";
import { Calendar, Clock, User, ArrowLeft, Share2, BookOpen, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useParams, useNavigate } from "react-router-dom";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock blog post data - in a real app, this would come from an API
  const blogPost = {
    id: id || "1",
    title: "The Future of AI Automation in Business Operations",
    excerpt: "Discover how AI automation is revolutionizing business processes and increasing efficiency across industries.",
    content: `
      <p>Artificial Intelligence (AI) automation is transforming the way businesses operate, creating unprecedented opportunities for efficiency, cost reduction, and innovation. As we move deeper into the digital age, organizations that embrace AI automation are gaining significant competitive advantages.</p>

      <h2>Understanding AI Automation</h2>
      <p>AI automation refers to the use of artificial intelligence technologies to perform tasks that traditionally require human intervention. This includes everything from simple rule-based processes to complex decision-making scenarios that involve machine learning and natural language processing.</p>

      <h3>Key Benefits of AI Automation</h3>
      <ul>
        <li><strong>Increased Efficiency:</strong> AI systems can process information and execute tasks at speeds far exceeding human capabilities.</li>
        <li><strong>Cost Reduction:</strong> By automating routine tasks, businesses can significantly reduce operational costs.</li>
        <li><strong>Improved Accuracy:</strong> AI systems eliminate human error in repetitive tasks, leading to more consistent results.</li>
        <li><strong>24/7 Operations:</strong> Unlike human workers, AI systems can operate continuously without breaks or downtime.</li>
        <li><strong>Scalability:</strong> AI solutions can easily scale up or down based on business needs.</li>
      </ul>

      <h2>Real-World Applications</h2>
      <p>Companies across various industries are already implementing AI automation with remarkable results. From customer service chatbots to predictive analytics in manufacturing, the applications are virtually limitless.</p>

      <blockquote>
        "The future belongs to companies that can effectively integrate AI automation into their core business processes while maintaining the human touch where it matters most."
      </blockquote>

      <h2>Getting Started with AI Automation</h2>
      <p>For businesses looking to implement AI automation, the journey begins with identifying the right processes to automate. Start with low-risk, high-impact areas where automation can provide immediate value.</p>

      <h3>Implementation Steps</h3>
      <ol>
        <li>Assess current processes and identify automation opportunities</li>
        <li>Choose the right AI tools and platforms</li>
        <li>Start with pilot projects to test effectiveness</li>
        <li>Scale successful implementations across the organization</li>
        <li>Continuously monitor and optimize performance</li>
      </ol>

      <p>As we look to the future, AI automation will continue to evolve and become more sophisticated. Businesses that start their automation journey today will be better positioned to thrive in tomorrow's competitive landscape.</p>
    `,
    author: "Michael Rodriguez",
    authorAvatar: "https://i.pravatar.cc/150?img=1",
    authorBio: "Senior Technology Consultant with 10+ years of experience in AI and automation solutions.",
    date: "2024-01-08",
    readTime: "6 min read",
    category: "AI Automation",
    image: "/blog.png",
    tags: ["AI", "Automation", "Business", "Technology"],
    views: 1247,
    likes: 89
  };

  const relatedPosts = [
    {
      id: 2,
      title: "Building Scalable Web Applications with Modern Technologies",
      excerpt: "Learn the best practices for creating web applications that can handle millions of users and scale seamlessly.",
      image: "/laptop.png",
      category: "Web Development",
      readTime: "8 min read",
      date: "2024-01-05"
    },
    {
      id: 3,
      title: "Cloud Migration Strategies: A Complete Guide",
      excerpt: "Everything you need to know about migrating your infrastructure to the cloud safely and efficiently.",
      image: "/blog.png",
      category: "Cloud Solutions",
      readTime: "7 min read",
      date: "2024-01-03"
    },
    {
      id: 4,
      title: "ERP System Implementation: Best Practices and Common Pitfalls",
      excerpt: "A comprehensive guide to successfully implementing ERP systems in your organization.",
      image: "/laptop.png",
      category: "ERP Systems",
      readTime: "9 min read",
      date: "2024-01-01"
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-background">
      {/* Header */}
      <div className="border-b border-border">
        <div className="container mx-auto px-6 lg:px-20 py-6">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </motion.button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-4xl mx-auto">
            {/* Category Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6"
            >
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">
                {blogPost.category}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6"
            >
              {blogPost.title}
            </motion.h1>

            {/* Excerpt */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-xl text-muted-foreground leading-relaxed mb-8"
            >
              {blogPost.excerpt}
            </motion.p>

            {/* Meta Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-6 mb-8"
            >
              <div className="flex items-center gap-3">
                <img
                  src={blogPost.authorAvatar}
                  alt={blogPost.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{blogPost.author}</p>
                  <p className="text-sm text-muted-foreground">{blogPost.authorBio}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(blogPost.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{blogPost.readTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span>{blogPost.views} views</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="ml-auto">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </motion.div>

            {/* Featured Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mb-12"
            >
              <img
                src={blogPost.image}
                alt={blogPost.title}
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-16">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: blogPost.content }}
                />

                {/* Tags */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="mt-12 pt-8 border-t border-border"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Tag className="w-5 h-5 text-muted-foreground" />
                    <span className="font-semibold text-foreground">Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {blogPost.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="sticky top-24 space-y-6"
                >
                  {/* Table of Contents */}
                  <div className="bg-muted/50 rounded-2xl p-6">
                    <h3 className="font-semibold text-foreground mb-4">Table of Contents</h3>
                    <ul className="space-y-2 text-sm">
                      <li><a href="#understanding" className="text-muted-foreground hover:text-primary transition-colors">Understanding AI Automation</a></li>
                      <li><a href="#benefits" className="text-muted-foreground hover:text-primary transition-colors">Key Benefits</a></li>
                      <li><a href="#applications" className="text-muted-foreground hover:text-primary transition-colors">Real-World Applications</a></li>
                      <li><a href="#getting-started" className="text-muted-foreground hover:text-primary transition-colors">Getting Started</a></li>
                    </ul>
                  </div>

                  {/* Author Card */}
                  <div className="bg-muted/50 rounded-2xl p-6">
                    <h3 className="font-semibold text-foreground mb-4">About the Author</h3>
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={blogPost.authorAvatar}
                        alt={blogPost.author}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-foreground">{blogPost.author}</p>
                        <p className="text-sm text-muted-foreground">Senior Technology Consultant</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{blogPost.authorBio}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">Related Articles</h2>
              <p className="text-muted-foreground">Continue exploring our latest insights and expert advice</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-5 group cursor-pointer flex flex-col"
                >
                  {/* Card Image Section */}
                  <div className="w-full h-30 rounded-xl mb-4 relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <span className="px-3 py-1 bg-white/90 text-gray-900 text-xs font-medium rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Content Section */}
                  <div className="flex-grow flex flex-col">
                    {/* Title */}
                    <h4 className="text-gray-900 font-bold text-lg mb-2 leading-tight">
                      {post.title}
                    </h4>

                    {/* Description */}
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-grow">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                      <span>{post.readTime}</span>
                    </div>

                    {/* Call-to-Action Button */}
                    <a href="#" className="text-gray-500 hover:text-gray-700 font-semibold text-sm transition-colors">
                      Read More →
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetails;
