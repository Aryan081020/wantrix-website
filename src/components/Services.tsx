import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { Search, Target, Share2, Palette, Zap, BarChart } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
  image: string;
}

function ServiceCard({ icon, title, description, index, image }: ServiceCardProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <Tilt
      tiltMaxAngleX={isMobile ? 0 : 5}
      tiltMaxAngleY={isMobile ? 0 : 5}
      glareEnable={!isMobile}
      glareMaxOpacity={0.1}
      glareColor="#0071e3"
      glarePosition="all"
      scale={isMobile ? 1 : 1.02}
    >
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
        viewport={{ once: true, margin: '-50px' }}
        whileHover={{ y: -8 }}
        className="glass overflow-hidden h-full relative group shadow-lg hover:shadow-2xl transition-shadow duration-300"
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent"></div>
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
            className="absolute top-4 left-4 w-12 h-12 rounded-apple bg-apple-blue flex items-center justify-center"
          >
            {icon}
          </motion.div>
        </div>

        <div className="p-8">
          <h3 className="text-2xl font-heading font-bold mb-3 text-apple-text group-hover:text-apple-blue transition-all">{title}</h3>
          <p className="text-apple-secondary leading-relaxed">{description}</p>
        </div>
      </motion.div>
    </Tilt>
  );
}

export default function Services() {
  const services = [
    {
      icon: <Search size={24} className="text-white" />,
      title: 'SEO & Content Strategy',
      description: 'Rank higher on Google and attract customers who are ready to buy. We create content strategies that actually convert.',
      image: 'https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: <Target size={24} className="text-white" />,
      title: 'Performance Marketing',
      description: 'Profitable ad campaigns on Google and Meta. Every rupee is tracked, tested, and optimized for maximum return.',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: <Share2 size={24} className="text-white" />,
      title: 'Social Media Management',
      description: 'Grow an engaged audience that turns into loyal customers. Content that people love, not just scroll past.',
      image: 'https://images.pexels.com/photos/267371/pexels-photo-267371.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: <Palette size={24} className="text-white" />,
      title: 'Branding & Design',
      description: 'Stand out in a crowded market with brand identity that captures attention and builds trust.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: <Zap size={24} className="text-white" />,
      title: 'Marketing Automation',
      description: 'Turn leads into customers on autopilot. Smart workflows that nurture relationships while you sleep.',
      image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: <BarChart size={24} className="text-white" />,
      title: 'Data Analytics',
      description: 'Know exactly what drives growth for your business. Clear dashboards that show what works and what does not.',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <section id="services" className="py-20 bg-apple-bg relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-apple-headline font-heading font-bold mb-4 text-apple-text">
            Services That <span className="text-apple-blue">Drive Results</span>
          </h2>
          <p className="text-apple-secondary text-xl max-w-2xl mx-auto">
            Practical solutions for businesses that want to grow. No fluff, just strategies that work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
