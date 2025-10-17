import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const AISuite = () => {
  const [activeCard, setActiveCard] = useState(0);

  const scrollToCard = (index: number) => {
    const container = document.getElementById('cardsContainer');
    const cards = document.querySelectorAll('.card');
    const card = cards[index] as HTMLElement;
    
    if (container && card) {
      const containerRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const scrollLeft = card.offsetLeft - (containerRect.width - cardRect.width) / 2;
      
      container.scrollTo({
        left: scrollLeft,
        behavior: 'smooth'
      });
    }
    setActiveCard(index);
  };

  useEffect(() => {
    const container = document.getElementById('cardsContainer');
    if (!container) return;

    const handleScroll = () => {
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.left + containerRect.width / 2;
      const cards = document.querySelectorAll('.card');

      cards.forEach((card, index) => {
        const cardRect = card.getBoundingClientRect();
        const cardCenter = cardRect.left + cardRect.width / 2;
        const distance = Math.abs(containerCenter - cardCenter);

        if (distance < cardRect.width / 2) {
          setActiveCard(index);
        }
      });
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-0">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-foreground">
            xDev{' '}
            <span 
              className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-5xl md:text-7xl font-light italic"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              AI Suite
            </span>
          </h1>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-6 md:gap-8 mb-12 overflow-x-auto pb-4"
        >
          {['AI Bulk Email Automation', 'AI Bulk Invoice Generator and Sender', 'AI Blog SEO Automation', 'AI Calling Automation'].map((item, index) => (
            <button
              key={index}
              onClick={() => scrollToCard(index)}
              className={`text-lg font-semibold px-5 py-3 rounded-lg transition-all duration-300 whitespace-nowrap ${
                activeCard === index
                  ? 'text-foreground bg-gray-200'
                  : 'text-gray-600 hover:text-foreground hover:bg-gray-100'
              }`}
            >
              {item}
            </button>
          ))}
        </motion.div>

        {/* Cards Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          id="cardsContainer"
          className="flex overflow-x-auto scroll-smooth gap-4 px-6 scrollbar-hide"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {/* AI Bulk Email Automation Card */}
          <div className={`card green min-w-[70%] max-w-[600px] scroll-snap-center rounded-xl p-6 md:p-8 flex items-center justify-between gap-8 bg-gradient-to-br from-teal-600 to-teal-700 transition-all duration-500 ${activeCard !== 0 ? 'blur-sm opacity-60' : 'blur-0 opacity-100'}`}>
            <div className="card-content flex-1 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                AI Bulk Email Automation
              </h3>
              <p className="text-sm md:text-base leading-relaxed mb-4 opacity-95">
                Automate your email campaigns with AI intelligence
              </p>
              <div className="mb-6 space-y-2">
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Personalized email content</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Automated follow-up sequences</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Smart scheduling & timing</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Performance analytics & insights</span>
                </div>
              </div>
              <button className="inline-block px-8 py-3 bg-white text-teal-800 text-sm font-semibold rounded-full hover:transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                Try it Free
              </button>
            </div>
            <div className="card-visual flex-1 flex items-center justify-center">
              <img 
                src="/blog.png" 
                alt="AI Bulk Email Automation Interface" 
                className="w-full h-auto max-w-md"
              />
            </div>
          </div>

          {/* AI Bulk Invoice Generator and Sender Card */}
          <div className={`card blue min-w-[70%] max-w-[600px] scroll-snap-center rounded-xl p-6 md:p-8 flex items-center justify-between gap-8 bg-gradient-to-br from-red-800 to-red-900 transition-all duration-500 ${activeCard !== 1 ? 'blur-sm opacity-60' : 'blur-0 opacity-100'}`}>
            <div className="card-content flex-1 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                AI Bulk Invoice Generator and Sender
              </h3>
              <p className="text-sm md:text-base leading-relaxed mb-4 opacity-95">
                Generate and send invoices in bulk with AI precision
              </p>
              <div className="mb-6 space-y-2">
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Bulk invoice generation</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Automated sending & tracking</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Custom templates & branding</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Payment reminders & follow-ups</span>
                </div>
              </div>
              <button className="inline-block px-8 py-3 bg-white text-red-800 text-sm font-semibold rounded-full hover:transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                Try it Free
              </button>
            </div>
            <div className="card-visual flex-1 flex items-center justify-center">
              <img 
                src="/blog.png" 
                alt="AI Bulk Invoice Generator and Sender Interface" 
                className="w-full h-auto max-w-md"
              />
            </div>
          </div>

          {/* AI Blog SEO Automation Card */}
          <div className={`card purple min-w-[70%] max-w-[600px] scroll-snap-center rounded-xl p-6 md:p-8 flex items-center justify-between gap-8 bg-gradient-to-br from-slate-600 to-slate-700 transition-all duration-500 ${activeCard !== 2 ? 'blur-sm opacity-60' : 'blur-0 opacity-100'}`}>
            <div className="card-content flex-1 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                AI Blog SEO Automation
              </h3>
              <p className="text-sm md:text-base leading-relaxed mb-4 opacity-95">
                Create SEO-optimized content automatically
              </p>
              <div className="mb-6 space-y-2">
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Keyword research & optimization</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Content structure & formatting</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Meta tags & descriptions</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Performance tracking & analytics</span>
                </div>
              </div>
              <button className="inline-block px-8 py-3 bg-white text-slate-800 text-sm font-semibold rounded-full hover:transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                Try it Free
              </button>
            </div>
            <div className="card-visual flex-1 flex items-center justify-center">
              <img 
                src="/blog.png" 
                alt="AI Blog SEO Automation Interface" 
                className="w-full h-auto max-w-md"
              />
            </div>
          </div>

          {/* AI Calling Automation Card */}
          <div className={`card brown min-w-[70%] max-w-[600px] scroll-snap-center rounded-xl p-6 md:p-8 flex items-center justify-between gap-8 bg-gradient-to-br from-green-700 to-green-800 transition-all duration-500 ${activeCard !== 3 ? 'blur-sm opacity-60' : 'blur-0 opacity-100'}`}>
            <div className="card-content flex-1 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                AI Calling Automation
              </h3>
              <p className="text-sm md:text-base leading-relaxed mb-4 opacity-95">
                Automate your calling campaigns with AI voice technology
              </p>
              <div className="mb-6 space-y-2">
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Natural voice conversations</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Automated call scheduling</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Lead qualification & scoring</span>
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Call recording & analytics</span>
                </div>
              </div>
              <button className="inline-block px-8 py-3 bg-white text-green-800 text-sm font-semibold rounded-full hover:transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                Try it Free
              </button>
            </div>
            <div className="card-visual flex-1 flex items-center justify-center">
              <img 
                src="/blog.png" 
                alt="AI Calling Automation Interface" 
                className="w-full h-auto max-w-md"
              />
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default AISuite;
