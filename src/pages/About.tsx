import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Target, Zap, Users, Award, Rocket, Building2, Home, User, TrendingUp } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

export default function AboutPage() {
  const coreValues = [
    {
      icon: <Rocket size={32} className="text-white" />,
      title: 'Execution Over Talk',
      description: 'We focus on doing, not just planning.',
    },
    {
      icon: <Target size={32} className="text-white" />,
      title: 'Results Matter',
      description: 'Every strategy is built for growth and ROI.',
    },
    {
      icon: <Zap size={32} className="text-white" />,
      title: 'Speed & Consistency',
      description: 'Fast delivery without compromising quality.',
    },
    {
      icon: <Award size={32} className="text-white" />,
      title: 'Modern Approach',
      description: 'We use the latest tools, trends, and systems.',
    },
  ];

  const clientTypes = [
    {
      icon: <Rocket size={32} />,
      title: 'Startups',
      description: 'Building strong foundations and generating early traction.',
    },
    {
      icon: <Building2 size={32} />,
      title: 'Real Estate Brands',
      description: 'High-quality leads and consistent deal flow.',
    },
    {
      icon: <Home size={32} />,
      title: 'Local Businesses',
      description: 'Turning local presence into real revenue.',
    },
    {
      icon: <User size={32} />,
      title: 'Personal Brands',
      description: 'Helping creators and professionals grow their audience.',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Growing Companies',
      description: 'Scaling marketing systems for long-term growth.',
    },
  ];

  const scrollToContact = () => {
    window.location.href = '/contact';
  };

  return (
    <div className="min-h-screen">
      <section className="relative py-32 overflow-hidden bg-apple-bg">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white"></div>
          <img
            src="https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Team working together"
            className="absolute inset-0 w-full h-full object-cover opacity-5"
            loading="lazy"
          />
          <motion.div
            className="absolute top-20 left-20 w-96 h-96 bg-apple-blue/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-80 h-80 bg-apple-blue/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.3, 0.2] }}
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
              About <span className="text-apple-blue">Wantrix</span>
            </h1>
            <p className="text-apple-secondary text-xl max-w-3xl mx-auto">
              We're not just another marketing agency. We're the growth partner that ambitious brands trust to scale, dominate, and win.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-apple-bgAlt">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-apple-text">
                Built for <span className="text-apple-blue">Modern Brands</span>
              </h2>
              <p className="text-apple-secondary text-lg mb-6 leading-relaxed">
                Wantrix Consultancy was created to help businesses grow faster with smarter marketing, better creatives, and performance-driven strategies.
              </p>
              <p className="text-apple-secondary text-lg leading-relaxed">
                We combine creative excellence with performance obsession. Our team does not just execute campaigns — we architect growth systems that scale. From startups to growing brands, we help businesses achieve measurable results.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass rounded-apple p-12 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-apple-blue/10 via-transparent to-apple-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <Rocket size={64} className="text-apple-blue mb-6" />
                <h3 className="text-3xl font-heading font-bold mb-4 text-apple-text">Founder's Vision</h3>
                <p className="text-apple-secondary text-lg leading-relaxed">
                  We started Wantrix with one goal — to remove the complexity of marketing and give businesses everything they need to grow in one place. No fluff, no unnecessary layers — just execution and results.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4 text-apple-text">
              Core <span className="text-apple-blue">Values</span>
            </h2>
            <p className="text-apple-secondary text-xl max-w-2xl mx-auto">
              The principles that drive everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {coreValues.map((value, index) => (
              <Tilt
                key={index}
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                glareEnable={true}
                glareMaxOpacity={0.15}
                glareColor="#00FFCC"
                scale={1.03}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-apple p-8 text-center h-full relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-apple-blue/5 via-transparent to-apple-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-apple bg-gradient-to-br from-apple-blue to-apple-blue flex items-center justify-center mx-auto mb-6 glow-cyan">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-heading font-bold mb-3 text-apple-text">{value.title}</h3>
                    <p className="text-apple-secondary">{value.description}</p>
                  </div>
                </motion.div>
              </Tilt>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4 text-apple-text">
              Who We <span className="text-apple-blue">Work With</span>
            </h2>
            <p className="text-apple-secondary text-xl max-w-2xl mx-auto">
              We partner with ambitious brands that want to grow faster and scale smarter
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {clientTypes.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-apple p-8 relative overflow-hidden group hover:border-apple-blue/50 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-apple-blue/5 via-transparent to-apple-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-apple bg-gradient-to-br from-apple-blue/20 to-apple-blue/20 flex items-center justify-center mb-6 text-apple-blue group-hover:scale-110 transition-transform duration-300">
                    {client.icon}
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3 text-apple-text">{client.title}</h3>
                  <p className="text-apple-secondary leading-relaxed">{client.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-apple-bg">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-apple-text">
              Ready to <span className="text-apple-blue">work together?</span>
            </h2>
            <p className="text-apple-secondary text-xl mb-8 max-w-2xl mx-auto">
              Let's build something extraordinary. Your growth story starts here.
            </p>
            <MagneticButton variant="primary" onClick={scrollToContact}>
              Get In Touch →
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
