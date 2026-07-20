import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;
    let currentTarget: HTMLElement | null = null;

    const updatePosition = (e: MouseEvent) => {
      if (rafId) return;

      rafId = requestAnimationFrame(() => {
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        }
        if (glowRef.current) {
          glowRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        }

        const target = e.target as HTMLElement;
        if (target !== currentTarget) {
          currentTarget = target;
          const isClickable = target.tagName === 'BUTTON' ||
                              target.tagName === 'A' ||
                              target.closest('button') !== null ||
                              target.closest('a') !== null;
          setIsPointer(isClickable);
        }

        rafId = 0;
      });
    };

    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    window.addEventListener('mousemove', updatePosition, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className={`custom-cursor ${isPointer ? 'pointer' : ''} ${isHidden ? 'hidden' : ''}`}
        style={{
          transform: 'translate(0px, 0px)',
          willChange: 'transform',
        }}
      />
      <div
        ref={glowRef}
        className={`custom-cursor-glow ${isPointer ? 'pointer' : ''} ${isHidden ? 'hidden' : ''}`}
        style={{
          transform: 'translate(0px, 0px)',
          willChange: 'transform',
        }}
      />
    </>
  );
}
