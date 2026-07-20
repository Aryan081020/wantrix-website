import { motion } from 'framer-motion';
import PricingComponent from '../components/Pricing';
import FAQ from '../components/FAQ';
import MagneticButton from '../components/MagneticButton';
import { Check, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { scrollToContact } from '../utils/scrollToContact';

export default function PricingPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const comparison = [
    { feature: 'Social Media Management', starter: true, growth: true, dominator: true },
    { feature: 'Basic Website Design', starter: true, growth: true, dominator: true },
    { feature: 'Monthly Reports', starter: true, growth: true, dominator: true },
    { feature: 'Meta & Google Ads', starter: false, growth: true, dominator: true },
    { feature: 'Video Content Creation', starter: false, growth: true, dominator: true },
    { feature: 'SEO Optimization', starter: false, growth: true, dominator: true },
    { feature: 'Marketing Automation', starter: false, growth: false, dominator: true },
    { feature: 'Custom Development', starter: false, growth: false, dominator: true },
    { feature: 'Dedicated Account Manager', starter: false, growth: true, dominator: true },
    { feature: '24/7 Priority Support', starter: false, growth: false, dominator: true },
    { feature: 'Advanced Analytics Dashboard', starter: false, growth: false, dominator: true },
    { feature: 'White-label Reporting', starter: false, growth: false, dominator: true },
  ];

  const handleContactClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        scrollToContact();
      }, 100);
    } else {
      scrollToContact();
    }
  };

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
              Simple Pricing. <span className="text-apple-blue">Maximum ROI</span>
            </h1>
            <p className="text-apple-secondary text-xl max-w-3xl mx-auto">
              No hidden fees. No surprises. Just powerful marketing that scales your business.
            </p>
          </motion.div>
        </div>
      </section>

      <PricingComponent />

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
              Compare <span className="text-apple-blue">Plans</span>
            </h2>
            <p className="text-apple-secondary text-xl">
              See what's included in each package
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass rounded-apple overflow-hidden max-w-5xl mx-auto"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left p-6 font-heading text-xl text-apple-text">Features</th>
                    <th className="text-center p-6 font-heading text-xl text-apple-text">Starter</th>
                    <th className="text-center p-6 font-heading text-xl">
                      <span className="text-apple-blue">Growth</span>
                    </th>
                    <th className="text-center p-6 font-heading text-xl text-apple-text">Dominator</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-apple-bgAlt transition-colors">
                      <td className="p-6 text-apple-text">{item.feature}</td>
                      <td className="text-center p-6">
                        {item.starter ? (
                          <Check className="text-apple-blue mx-auto" size={20} />
                        ) : (
                          <X className="text-apple-secondary mx-auto" size={20} />
                        )}
                      </td>
                      <td className="text-center p-6">
                        {item.growth ? (
                          <Check className="text-apple-blue mx-auto" size={20} />
                        ) : (
                          <X className="text-apple-secondary mx-auto" size={20} />
                        )}
                      </td>
                      <td className="text-center p-6">
                        {item.dominator ? (
                          <Check className="text-apple-blue mx-auto" size={20} />
                        ) : (
                          <X className="text-apple-secondary mx-auto" size={20} />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      <FAQ />

      <section className="py-24 bg-apple-bg">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-apple-text">
              Need a <span className="text-apple-blue">custom package?</span>
            </h2>
            <p className="text-apple-secondary text-xl mb-8 max-w-2xl mx-auto">
              Every business is unique. Let's create a plan tailored to your specific goals and budget.
            </p>
            <MagneticButton variant="primary" onClick={handleContactClick}>
              Contact Us →
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
