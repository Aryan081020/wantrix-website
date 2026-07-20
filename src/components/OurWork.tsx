import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { ExternalLink, Monitor, Smartphone, Tablet } from 'lucide-react';

interface ProjectProps {
  title: string;
  category: string;
  description: string;
  metrics: { label: string; value: string }[];
  deviceType: 'desktop' | 'mobile' | 'tablet';
  index: number;
  image: string;
}

function ProjectCard({ title, category, description, metrics, deviceType, index, image }: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add('visible');
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const deviceIcon = {
    desktop: <Monitor className="text-apple-blue" size={24} />,
    mobile: <Smartphone className="text-apple-blue" size={24} />,
    tablet: <Tablet className="text-apple-blue" size={24} />,
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      viewport={{ once: true }}
      className="glass p-8 hover:scale-105 transition-all duration-500 group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-apple-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {deviceIcon[deviceType]}
            <span className="text-sm font-mono text-apple-secondary">{category}</span>
          </div>
          <ExternalLink className="text-apple-secondary group-hover:text-apple-blue transition-colors" size={20} />
        </div>

        <div className="mb-6">
          <div className="aspect-video rounded-apple mb-4 relative overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/20 to-transparent"></div>
          </div>
        </div>

        <h3 className="text-2xl font-heading font-bold mb-3 text-apple-text group-hover:text-apple-blue transition-all">
          {title}
        </h3>
        <p className="text-apple-secondary mb-6 leading-relaxed">{description}</p>

        <div className="grid grid-cols-3 gap-4">
          {metrics.map((metric, idx) => (
            <div key={idx} className="text-center">
              <div className="text-2xl font-bold text-apple-blue mb-1">{metric.value}</div>
              <div className="text-xs text-apple-secondary">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function OurWork() {
  const projects = [
    {
      title: 'LuxVilla Properties',
      category: 'Real Estate',
      description: 'Digital marketing strategy that brought in qualified leads and increased property sales.',
      metrics: [
        { label: 'ROI', value: '340%' },
        { label: 'Leads/Mo', value: '2.4K' },
        { label: 'Conv Rate', value: '18%' },
      ],
      deviceType: 'desktop' as const,
      image: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'FitCore App',
      category: 'Health & Fitness',
      description: 'App marketing campaign that drove 50K downloads and strong user retention.',
      metrics: [
        { label: 'Downloads', value: '50K' },
        { label: 'Retention', value: '67%' },
        { label: 'Rating', value: '4.8' },
      ],
      deviceType: 'mobile' as const,
      image: 'https://images.pexels.com/photos/4164759/pexels-photo-4164759.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'StyleHub E-commerce',
      category: 'Fashion Retail',
      description: 'E-commerce marketing strategy with content and ads that significantly increased sales.',
      metrics: [
        { label: 'Revenue', value: '+285%' },
        { label: 'ROAS', value: '4.7x' },
        { label: 'AOV', value: '+42%' },
      ],
      deviceType: 'tablet' as const,
      image: 'https://images.pexels.com/photos/974911/pexels-photo-974911.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'TechSaaS Platform',
      category: 'B2B SaaS',
      description: 'B2B marketing that reduced customer acquisition costs while growing monthly revenue.',
      metrics: [
        { label: 'MRR Growth', value: '+156%' },
        { label: 'CAC', value: '-38%' },
        { label: 'LTV', value: '₹4.2L' },
      ],
      deviceType: 'desktop' as const,
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'GlowSkin Clinic',
      category: 'Beauty & Wellness',
      description: 'Local marketing and social media strategy that increased bookings and built a strong following.',
      metrics: [
        { label: 'Bookings', value: '+420%' },
        { label: 'Followers', value: '85K' },
        { label: 'Eng Rate', value: '12.4%' },
      ],
      deviceType: 'mobile' as const,
      image: 'https://images.pexels.com/photos/3738386/pexels-photo-3738386.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'StartupX Series A',
      category: 'Venture Capital',
      description: 'Branding and pitch deck design that helped secure Series A funding.',
      metrics: [
        { label: 'Funding', value: '₹45Cr' },
        { label: 'Valuation', value: '3.2x' },
        { label: 'Pitch Win', value: '92%' },
      ],
      deviceType: 'tablet' as const,
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <section id="work" className="py-20 bg-apple-bgAlt relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-apple-headline font-heading font-bold mb-4 text-apple-text">
            Recent <span className="text-apple-blue">Work</span>
          </h2>
          <p className="text-apple-secondary text-xl max-w-2xl mx-auto">
            Results from brands we've helped grow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
