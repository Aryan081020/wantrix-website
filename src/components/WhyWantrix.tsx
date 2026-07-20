import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { Target, Zap, Rocket, Palette, TrendingUp } from 'lucide-react';
import MagneticButton from './MagneticButton';

interface WhyCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

function WhyCard({ icon, title, description, index }: WhyCardProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <Tilt
      tiltMaxAngleX={isMobile ? 0 : 8}
      tiltMaxAngleY={isMobile ? 0 : 8}
      glareEnable={!isMobile}
      glareMaxOpacity={0.15}
      glareColor="#0071e3"
      scale={isMobile ? 1 : 1.03}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
        viewport={{ once: true, margin: '-50px' }}
        className="glass p-8 h-full relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-apple-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <div className="relative z-10">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
            className="w-14 h-14 rounded-apple bg-apple-blue flex items-center justify-center mb-6 transition-all duration-300"
          >
            {icon}
          </motion.div>
          <h3 className="text-2xl font-heading font-bold mb-3 text-apple-text group-hover:text-apple-blue transition-all">
            {title}
          </h3>
          <p className="text-apple-secondary leading-relaxed">{description}</p>
        </div>
      </motion.div>
    </Tilt>
  );
}

export default function WhyWantrix() {
  const reasons = [
    {
      icon: <Target size={28} className="text-white" />,
      title: 'One Team for Everything',
      description: 'Stop juggling multiple vendors. Get all your marketing under one roof.',
    },
    {
      icon: <TrendingUp size={28} className="text-white" />,
      title: 'Results Over Vanity Metrics',
      description: 'We care about leads, sales, and ROI. Not likes or follower counts.',
    },
    {
      icon: <Zap size={28} className="text-white" />,
      title: 'Speed Without Compromise',
      description: 'Fast execution that never sacrifices quality.',
    },
    {
      icon: <Palette size={28} className="text-white" />,
      title: 'Design That Converts',
      description: 'Beautiful work that actually sells. Form meets function.',
    },
    {
      icon: <Rocket size={28} className="text-white" />,
      title: 'Built for Growth',
      description: 'Strategies and systems that scale alongside your business.',
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-apple-bg relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Professional workspace"
          className="w-full h-full object-cover opacity-5"
          loading="lazy"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-apple-headline font-heading font-bold mb-4 text-apple-text">
            Why Work With <span className="text-apple-blue">Us</span>
          </h2>
          <p className="text-apple-secondary text-xl max-w-2xl mx-auto">
            Marketing that moves the needle. Partners who care about your growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {reasons.map((reason, index) => (
            <WhyCard key={index} {...reason} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xl text-apple-text mb-6">Ready to see what's possible?</p>
          <MagneticButton variant="primary" onClick={scrollToContact}>
            Let's Talk
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
