import React from 'react';
import { motion, type Variants, type RepeatType } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  const grid = Array.from({ length: 20 }, (_, i) => i);

  const dotVariants: Variants = {
    initial: {
      opacity: 0,
      scale: 0.5,
    },
    animate: (_i: number) => ({
      opacity: [0, 0.3, 0],
      scale: 1,
      transition: {
        delay: Math.random() * 5,
        duration: 3,
        repeat: Infinity,
        repeatType: "loop" as RepeatType,
        ease: 'easeInOut',
      },
    }),
  };

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <svg width="100%" height="100%" className="absolute inset-0">
        <defs>
          <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(50, 205, 50, 0.1)" strokeWidth="1"/>
          </pattern>
           <radialGradient id="glow">
              <stop offset="0%" stopColor="rgba(50, 205, 50, 0.4)" />
              <stop offset="100%" stopColor="rgba(50, 205, 50, 0)" />
            </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div className="absolute inset-0">
        {grid.map((row) =>
          grid.map((col) => {
            const i = row * 20 + col;
            return (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  top: `${row * 5}%`,
                  left: `${col * 5}%`,
                  width: '100px',
                  height: '100px',
                  background: 'url(#glow)',
                }}
                variants={dotVariants}
                initial="initial"
                animate="animate"
                custom={i}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default AnimatedBackground;
