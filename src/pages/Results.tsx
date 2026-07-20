import { motion } from 'framer-motion';
import Testimonials from '../components/Testimonials';
import MagneticButton from '../components/MagneticButton';
import { Search, Rocket, TrendingUp, BarChart3, Zap, Target, PenTool, Users, LineChart, Clock } from 'lucide-react';

export default function ResultsPage() {
  const scrollToContact = () => {
    window.location.href = '/contact';
  };

  const process = [
    {
      icon: <Search size={32} />,
      title: 'Research & Strategy',
      description: 'We understand your market, audience, and competition.',
    },
    {
      icon: <Rocket size={32} />,
      title: 'Execution',
      description: 'Ads, creatives, funnels, and systems — built to perform.',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Optimization',
      description: 'Continuous testing and improvement for better ROI.',
    },
    {
      icon: <BarChart3 size={32} />,
      title: 'Scaling',
      description: 'We double down on what works and scale aggressively.',
    },
  ];

  const highlights = [
    {
      icon: <BarChart3 size={28} />,
      title: 'Data-Driven Campaigns',
      description: 'Every decision backed by analytics',
    },
    {
      icon: <Zap size={28} />,
      title: 'Performance-Focused Execution',
      description: 'Built for results, not vanity metrics',
    },
    {
      icon: <PenTool size={28} />,
      title: 'Creative That Converts',
      description: 'Designed to drive action',
    },
    {
      icon: <Target size={28} />,
      title: 'Scalable Growth Systems',
      description: 'Built to scale with your business',
    },
  ];

  const deliverables = [
    {
      icon: <Target size={32} />,
      title: 'High-Converting Campaigns',
      description: 'Strategies and execution designed to maximize conversions and minimize waste.',
    },
    {
      icon: <PenTool size={32} />,
      title: 'Premium Creatives',
      description: 'Eye-catching designs and copy that resonate with your target audience.',
    },
    {
      icon: <Users size={32} />,
      title: 'Lead Generation Systems',
      description: 'Automated funnels that capture, nurture, and convert leads consistently.',
    },
    {
      icon: <LineChart size={32} />,
      title: 'Performance Tracking',
      description: 'Real-time dashboards showing exactly where your money is going and what it is returning.',
    },
    {
      icon: <Clock size={32} />,
      title: 'Fast Execution',
      description: 'Quick turnaround times without compromising quality or strategy.',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Consistent Growth',
      description: 'Sustainable strategies that compound over time, not just short-term wins.',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-32 overflow-hidden bg-apple-bg">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white"></div>
          <motion.div
            className="absolute top-20 left-20 w-96 h-96 bg-apple-blue/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-80 h-80 bg-apple-blue/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 text-apple-text">
              How We Drive <span className="text-apple-blue">Real Growth</span>
            </h1>
            <p className="text-apple-secondary text-xl max-w-3xl mx-auto">
              We focus on strategy, execution, and performance — not vanity metrics.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-apple-bgAlt relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-apple-blue/5 via-transparent to-apple-blue/5"></div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-apple-text">
              Built for <span className="text-apple-blue">Real Growth</span>
            </h2>
            <p className="text-apple-secondary text-lg max-w-2xl mx-auto">
              We focus on strategy, execution, and performance — not vanity metrics.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-apple p-6 text-center group hover:border-apple-blue/50 transition-all duration-300"
              >
                <div className="flex justify-center mb-4 text-apple-blue group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-heading font-bold mb-2 text-apple-text">{item.title}</h3>
                <p className="text-apple-secondary text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-apple-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-apple-blue/5 to-transparent"></div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4 text-apple-text">
              Our <span className="text-apple-blue">Process</span>
            </h2>
            <p className="text-apple-secondary text-xl max-w-2xl mx-auto">
              A proven framework for driving measurable growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="glass rounded-apple p-8 h-full group hover:border-apple-blue/50 transition-all duration-300">
                  <div className="absolute -top-4 left-8 w-12 h-12 rounded-apple bg-gradient-to-br from-apple-blue to-apple-blue flex items-center justify-center font-heading font-bold text-xl glow-cyan">
                    {index + 1}
                  </div>
                  <div className="text-apple-blue mb-6 mt-4 group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3 text-apple-text">{step.title}</h3>
                  <p className="text-apple-secondary leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-apple-bgAlt">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4 text-apple-text">
              What <span className="text-apple-blue">You Get</span>
            </h2>
            <p className="text-apple-secondary text-xl max-w-2xl mx-auto">
              Comprehensive solutions designed to drive results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {deliverables.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-apple p-8 group hover:border-apple-blue/50 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-apple bg-gradient-to-br from-apple-blue/20 to-apple-blue/20 flex items-center justify-center mb-6 text-apple-blue group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-heading font-bold mb-3 text-apple-text">{item.title}</h3>
                <p className="text-apple-secondary leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-apple-bg">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-apple-text">
              Real-Time <span className="text-apple-blue">Performance Tracking</span>
            </h2>
            <p className="text-apple-secondary text-xl max-w-2xl mx-auto">
              Know exactly where your marketing dollars go and what they return
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="glass rounded-apple overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Analytics Dashboard"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-heading font-bold mb-3 text-apple-text">Campaign Analytics</h3>
                <p className="text-apple-secondary leading-relaxed">
                  Track every metric that matters with real-time dashboards showing ROI, conversions, and customer acquisition costs.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="glass rounded-apple overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Growth Metrics"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-heading font-bold mb-3 text-apple-text">Growth Insights</h3>
                <p className="text-apple-secondary leading-relaxed">
                  Data-driven insights that help you make informed decisions and optimize your marketing strategy for maximum impact.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="py-24 bg-apple-bgAlt">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-apple-text">
              Want results like <span className="text-apple-blue">this for your brand?</span>
            </h2>
            <p className="text-apple-secondary text-xl mb-8 max-w-2xl mx-auto">
              Let's build a growth strategy designed for your business
            </p>
            <MagneticButton variant="primary" onClick={scrollToContact}>
              Book a Free Consultation →
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
