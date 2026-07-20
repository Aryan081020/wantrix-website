import { useState } from 'react';
import { Check, Zap } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { scrollToContact } from '../utils/scrollToContact';
import { motion } from 'framer-motion';

interface PricingTierProps {
  name: string;
  price: number;
  annualPrice: number;
  features: string[];
  popular?: boolean;
  isAnnual: boolean;
}

function PricingCard({ name, price, annualPrice, features, popular, isAnnual }: PricingTierProps) {
  const displayPrice = isAnnual ? annualPrice : price;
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
      className={`glass p-8 relative shadow-lg hover:shadow-2xl transition-shadow duration-300 ${
        popular ? 'border-2 border-apple-blue scale-105' : ''
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-apple-blue text-white px-6 py-2 rounded-apple-button text-sm font-bold flex items-center gap-2">
            <Zap size={16} /> Most Popular
          </div>
        </div>
      )}

      <h3 className="text-2xl font-heading font-bold mb-2 text-apple-text">{name}</h3>
      <div className="mb-6">
        <span className="text-5xl font-heading font-bold text-apple-blue">₹{displayPrice.toLocaleString()}</span>
        <span className="text-apple-secondary">/mo</span>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check size={20} className="text-apple-blue mt-1 flex-shrink-0" />
            <span className="text-apple-text">{feature}</span>
          </li>
        ))}
      </ul>

      <motion.button
        onClick={handleGetStarted}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-full py-3 rounded-apple-button font-semibold transition-all duration-300 ${
          popular
            ? 'bg-apple-blue text-white hover:bg-[#0077ed]'
            : 'glass glass-hover text-apple-text'
        }`}
      >
        Get Started →
      </motion.button>
    </motion.div>
  );
}

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const tiers = [
    {
      name: 'Starter',
      price: 25000,
      annualPrice: 20000,
      features: [
        'Social media presence on one platform',
        '8 posts per month with captions',
        'Monthly performance snapshot',
      ],
    },
    {
      name: 'Growth',
      price: 35000,
      annualPrice: 28000,
      popular: true,
      features: [
        'Meta ads that convert',
        'Custom creative for ads and social',
        'Landing page built for conversions',
        'Weekly performance tuning',
      ],
    },
    {
      name: 'Performance',
      price: 75000,
      annualPrice: 60000,
      features: [
        'Multi-platform ads (Meta and Google)',
        'Complete funnel strategy',
        'High-impact creative production',
        'Advanced tracking and scaling',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-apple-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-apple-headline font-heading font-bold mb-4 text-apple-text">
            Pricing That Makes <span className="text-apple-blue">Sense</span>
          </h2>
          <p className="text-apple-secondary text-xl mb-8">
            Clear packages built to grow your business, not drain your budget.
          </p>

          <div className="inline-flex items-center gap-4 glass rounded-apple-button p-2">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-apple-button transition-all duration-300 ${
                !isAnnual ? 'bg-apple-blue text-white' : 'text-apple-secondary'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-apple-button transition-all duration-300 ${
                isAnnual ? 'bg-apple-blue text-white' : 'text-apple-secondary'
              }`}
            >
              Annual <span className="text-apple-blue ml-2">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <PricingCard key={tier.name} {...tier} isAnnual={isAnnual} />
          ))}
        </div>
      </div>
    </section>
  );
}
