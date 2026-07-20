import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Package, Users, TrendingUp, Zap } from 'lucide-react';

interface StatProps {
  icon: React.ReactNode;
  value?: number;
  suffix?: string;
  label: string;
  textValue?: string;
  index: number;
}

function StatCard({ icon, value, suffix, label, textValue, index }: StatProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Smooth counter animation
  useEffect(() => {
    if (!value || hasAnimated || !isVisible) return;

    setHasAnimated(true);

    const duration = 1200;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);

      // Ease-out (premium feel)
      const eased = 1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(eased * value);
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    requestAnimationFrame(animate);
  }, [value, isVisible, hasAnimated]);

  // Mobile check (for tilt performance)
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
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        onViewportEnter={() => setIsVisible(true)}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true, amount: 0.5 }}
        whileHover={{ y: -6, scale: 1.02 }}
        className="glass p-8 text-center relative overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-300"
      >
        {/* subtle glow */}
        <div className="absolute inset-0 bg-apple-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {/* floating background blob */}
        <motion.div
          className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <div className="relative z-10">
          {/* icon */}
          <motion.div
            className="flex justify-center mb-4 text-apple-blue"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {icon}
          </motion.div>

          {/* value */}
          {textValue ? (
            <div className="text-apple-headline font-heading font-bold text-apple-text mb-2">
              {textValue}
            </div>
          ) : (
            <div className="text-apple-headline font-heading font-bold text-apple-text mb-2 font-mono">
              {count}{suffix}
            </div>
          )}

          {/* label */}
          <div className="text-apple-secondary">{label}</div>
        </div>
      </motion.div>
    </Tilt>
  );
}

export default function Stats() {
  const stats = [
    { icon: <Package size={40} />, value: 10, suffix: '+', label: 'Campaigns Launched' },
    { icon: <Users size={40} />, value: 5, suffix: '+', label: 'Growing Brands' },
    { icon: <TrendingUp size={40} />, value: 100, suffix: '+', label: 'Qualified Leads Delivered' },
    { icon: <Zap size={40} />, textValue: '24–48 hrs', label: 'Fast Turnaround' },
  ];

  return (
    <section id="stats" className="py-20 bg-apple-bgAlt relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}