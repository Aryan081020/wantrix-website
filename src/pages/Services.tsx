import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Search, Target, Share2, Palette, Zap, BarChart, Video, Code } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import { useNavigate, useLocation } from 'react-router-dom';
import { scrollToContact } from '../utils/scrollToContact';

interface ServiceDetailProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  index: number;
}

function ServiceDetailCard({ icon, title, description, features, index }: ServiceDetailProps) {
  return (
    <Tilt
      tiltMaxAngleX={6}
      tiltMaxAngleY={6}
      glareEnable={true}
      glareMaxOpacity={0.15}
      glareColor="#0071e3"
      scale={1.02}
    >
      <motion.div
        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="glass p-8 relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-apple-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <div className="relative z-10">
          <div className="flex items-start gap-6 mb-6">
            <div className="w-16 h-16 rounded-apple bg-apple-blue flex items-center justify-center flex-shrink-0">
              {icon}
            </div>
            <div>
              <h3 className="text-3xl font-heading font-bold mb-2 text-apple-text group-hover:text-apple-blue transition-all">
                {title}
              </h3>
              <p className="text-apple-secondary text-lg">{description}</p>
            </div>
          </div>

          <div className="space-y-3">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-apple-blue"></div>
                <span className="text-apple-text">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </Tilt>
  );
}

export default function ServicesPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleGetStarted = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        scrollToContact();
      }, 100);
    } else {
      scrollToContact();
    }
  };

  const services = [
    {
      icon: <Target size={32} className="text-white" />,
      title: 'Performance Marketing',
      description: 'Data-driven ad campaigns that deliver measurable ROI',
      features: [
        'Meta Ads (Facebook & Instagram)',
        'Google Ads (Search, Display, YouTube)',
        'LinkedIn & Twitter Ads',
        'Advanced audience targeting & retargeting',
        'Conversion rate optimization',
        'Multi-channel attribution tracking',
      ],
    },
    {
      icon: <Search size={32} className="text-white" />,
      title: 'SEO & Content Strategy',
      description: 'Dominate search rankings and drive organic traffic',
      features: [
        'Technical SEO audits & optimization',
        'Keyword research & content planning',
        'On-page & off-page SEO',
        'Content creation & copywriting',
        'Link building campaigns',
        'Local SEO for businesses',
      ],
    },
    {
      icon: <Code size={32} className="text-white" />,
      title: 'Website Design & Development',
      description: 'High-converting, modern websites that elevate your brand',
      features: [
        'Custom website design',
        'Responsive & mobile-first development',
        'E-commerce solutions',
        'Landing page optimization',
        'CMS integration',
        'Performance & speed optimization',
      ],
    },
    {
      icon: <Palette size={32} className="text-white" />,
      title: 'Branding & Design',
      description: 'Visual identities that make your competitors jealous',
      features: [
        'Logo design & brand identity',
        'Brand style guides',
        'Social media creatives',
        'Ad creatives & banner design',
        'Packaging & print design',
        'UI/UX design for digital products',
      ],
    },
    {
      icon: <Video size={32} className="text-white" />,
      title: 'Video Production & Editing',
      description: 'Engaging video content that stops the scroll',
      features: [
        'Social media videos (Reels, Shorts, TikTok)',
        'Product demo videos',
        'Ad creatives for paid campaigns',
        'Explainer & promotional videos',
        'Motion graphics & animation',
        'Video editing & post-production',
      ],
    },
    {
      icon: <Share2 size={32} className="text-white" />,
      title: 'Social Media Management',
      description: 'Build a presence that converts followers into customers',
      features: [
        'Content strategy & calendar planning',
        'Daily posting & community management',
        'Influencer partnerships',
        'Social media audits',
        'Engagement growth strategies',
        'Social listening & reputation management',
      ],
    },
    {
      icon: <Zap size={32} className="text-white" />,
      title: 'Marketing Automation',
      description: 'Scale your marketing without scaling your team',
      features: [
        'CRM setup & integration',
        'Email marketing automation',
        'Lead nurturing workflows',
        'Sales funnel optimization',
        'Zapier & automation tools',
        'Customer journey mapping',
      ],
    },
    {
      icon: <BarChart size={32} className="text-white" />,
      title: 'Analytics & Reporting',
      description: 'Know exactly what drives results',
      features: [
        'Custom analytics dashboards',
        'Google Analytics setup & tracking',
        'Conversion tracking & attribution',
        'ROI & performance reporting',
        'A/B testing & experimentation',
        'Data-driven insights & recommendations',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-32 overflow-hidden bg-apple-bg">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-apple-bgAlt to-apple-bg"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-apple-hero font-heading font-bold mb-6 text-apple-text">
              Our <span className="text-apple-blue">Services</span>
            </h1>
            <p className="text-apple-secondary text-xl max-w-3xl mx-auto mb-8">
              Full-stack marketing solutions designed to dominate. From strategy to execution, we handle everything your brand needs to scale.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-apple-bgAlt">
        <div className="container mx-auto px-6">
          <div className="space-y-8">
            {services.map((service, index) => (
              <ServiceDetailCard key={index} {...service} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-2xl font-bold mb-4 text-apple-text">Ready to dominate your market?</p>
            <p className="text-apple-secondary mb-8">Let's build a custom strategy for your brand.</p>
            <MagneticButton variant="primary" onClick={handleGetStarted}>
              Get Started →
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
