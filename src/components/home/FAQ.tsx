import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "What services do you offer?",
      answer: "We provide comprehensive digital solutions including AI automation, web development, cloud solutions, mobile app development, custom corporate solutions, and Shopify development. Our team specializes in modern technologies and scalable architectures."
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on complexity and scope. Simple websites typically take 2-4 weeks, while complex enterprise solutions can take 3-6 months. We provide detailed timelines during our initial consultation and keep you updated throughout the development process."
    },
    {
      question: "What technologies do you use for development?",
      answer: "We use modern, cutting-edge technologies including React, Next.js, TypeScript, Node.js, and various cloud platforms. Our development approach focuses on performance, scalability, and user experience while ensuring cross-browser compatibility and SEO optimization."
    },
    {
      question: "Do you provide ongoing support after project completion?",
      answer: "Yes, we offer comprehensive post-launch support including maintenance, updates, bug fixes, and feature enhancements. We provide different support packages to match your needs, from basic maintenance to 24/7 monitoring and support."
    },
    {
      question: "How do you determine project pricing?",
      answer: "Our pricing is based on project scope, complexity, timeline, and specific requirements. We provide detailed quotes after understanding your needs during our initial consultation. We offer flexible pricing models including fixed-price projects and hourly rates for ongoing work."
    }
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-20 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
            Got{" "}
            <span 
              className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-5xl sm:text-6xl lg:text-7xl font-light italic"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              questions?
            </span>
          </h2>

          <p className="text-text-secondary text-base md:text-lg max-w-3xl mx-auto">
            Find answers to common questions about our services, process, and how we can help transform your business with cutting-edge technology solutions.
          </p>
        </div>

        {/* FAQ Content */}
        <div className="space-y-3 max-w-4xl mx-auto">
          {faqs.map((faq, index) => {
            const isOpen = openItems.includes(index);
            
            return (
              <div
                key={index}
                className="bg-background rounded-2xl border border-border hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50/50 rounded-2xl transition-colors"
                >
                  <h4 className="text-lg font-semibold text-text-primary pr-4">
                    {faq.question}
                  </h4>
                  <div className="flex-shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-primary" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-text-muted" />
                    )}
                  </div>
                </button>
                
                {isOpen && (
                  <div className="px-6 pb-5">
                    <div className="border-t border-border pt-4">
                      <p className="text-text-secondary leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-text-secondary text-lg">
            Still have questions? Email us
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
