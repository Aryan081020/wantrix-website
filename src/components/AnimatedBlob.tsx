import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function AnimatedBlob() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = () => setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const blob1Animate = reducedMotion
    ? {}
    : {
        x: [0, 50, 0],
        y: [0, -30, 0],
        rotate: [0, 180, 360],
      };

  const blob2Animate = reducedMotion
    ? {}
    : {
        x: [0, -40, 0],
        y: [0, 40, 0],
        rotate: [360, 180, 0],
      };

  const blob3Animate = reducedMotion
    ? {}
    : {
        scale: [1, 1.1, 1],
        x: [0, 30, 0],
      };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px]"
        animate={blob1Animate}
        transition={{
          duration: isMobile ? 40 : 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div
          className="w-full h-full blur-3xl opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.3) 0%, rgba(14, 165, 233, 0.2) 40%, transparent 70%)',
            willChange: 'transform',
          }}
        />
      </motion.div>

      <motion.div
        className="absolute top-1/2 right-0 w-[500px] h-[500px]"
        animate={blob2Animate}
        transition={{
          duration: isMobile ? 35 : 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div
          className="w-full h-full blur-3xl opacity-25"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(14, 165, 233, 0.25) 0%, rgba(6, 182, 212, 0.15) 40%, transparent 70%)',
            willChange: 'transform',
          }}
        />
      </motion.div>

      <motion.div
        className="absolute -bottom-1/4 left-1/3 w-[400px] h-[400px]"
        animate={blob3Animate}
        transition={{
          duration: isMobile ? 30 : 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div
          className="w-full h-full blur-3xl opacity-20"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.2) 0%, rgba(37, 99, 235, 0.1) 40%, transparent 70%)',
            willChange: 'transform',
          }}
        />
      </motion.div>
    </div>
  );
}
