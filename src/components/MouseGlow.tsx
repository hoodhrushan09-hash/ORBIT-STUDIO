import { useEffect, useState, useRef } from 'react';
import { motion, useSpring } from 'motion/react';

export default function MouseGlow() {
  const [isHovering, setIsHovering] = useState(false);
  const hoverStateRef = useRef(false);

  // Smooth out the movement
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorX = useSpring(-500, springConfig); // Start off-screen
  const cursorY = useSpring(-500, springConfig);

  useEffect(() => {
    let animationFrameId: number;
    let targetHover = false;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      const target = e.target as HTMLElement;
      targetHover = !!(target.closest('button') || target.tagName.toLowerCase() === 'a' || target.closest('.interactive'));
      
      if (targetHover !== hoverStateRef.current) {
        hoverStateRef.current = targetHover;
        setIsHovering(targetHover);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-96 h-96 rounded-full pointer-events-none z-0 opacity-40 blur-[80px] will-change-transform"
        style={{
          background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.4) 0%, rgba(0, 0, 0, 0) 70%)',
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0.6 : 0.4
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
