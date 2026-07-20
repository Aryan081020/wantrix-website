import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

export default function FloatingElements() {
  const mousePositionRef = useRef({ x: 0, y: 0 });
  const elementRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;

      mousePositionRef.current = { x, y };

      if (rafId) return;

      rafId = requestAnimationFrame(() => {
        elementRefs.current.forEach((el) => {
          if (el) {
            el.style.transform = `translate(${mousePositionRef.current.x}px, ${mousePositionRef.current.y}px)`;
          }
        });
        rafId = 0;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const elements = [
    {
      id: 1,
      size: 'w-64 h-64',
      gradient: 'from-blue-500/10 to-cyan-500/10',
      delay: 0,
      duration: 20,
      x: '10%',
      y: '20%',
    },
    {
      id: 2,
      size: 'w-96 h-96',
      gradient: 'from-purple-500/5 to-pink-500/5',
      delay: 2,
      duration: 25,
      x: '70%',
      y: '60%',
    },
    {
      id: 3,
      size: 'w-48 h-48',
      gradient: 'from-cyan-500/10 to-blue-500/10',
      delay: 4,
      duration: 18,
      x: '80%',
      y: '10%',
    },
    {
      id: 4,
      size: 'w-72 h-72',
      gradient: 'from-blue-400/8 to-indigo-500/8',
      delay: 1,
      duration: 22,
      x: '15%',
      y: '70%',
    },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {elements.map((element, index) => (
        <motion.div
          key={element.id}
          className={`absolute ${element.size} rounded-full bg-gradient-to-br ${element.gradient} blur-3xl`}
          style={{
            left: element.x,
            top: element.y,
          }}
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -40, 40, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: element.delay,
          }}
        >
          <div
            ref={(el) => (elementRefs.current[index] = el)}
            className="w-full h-full"
            style={{
              transition: 'transform 0.1s ease-out',
              willChange: 'transform',
            }}
          />
        </motion.div>
      ))}

      <motion.div
        className="absolute w-32 h-32 top-1/3 left-1/4 blur-2xl"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute w-40 h-40 bottom-1/4 right-1/3 blur-2xl"
        style={{
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />
    </div>
  );
}
