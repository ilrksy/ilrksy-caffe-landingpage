import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface AnimatedH3Props {
  children: string;
  className?: string;
  delay?: number;
}

export const AnimatedH3: React.FC<AnimatedH3Props> = ({ 
  children, 
  className = "", 
  delay = 0 
}) => {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const letters = containerRef.current.querySelectorAll('.animated-letter');
    if (letters.length === 0) return;

    // Reset styles initially before animating
    gsap.set(letters, {
      opacity: 0,
      y: 15,
      filter: "blur(10px)"
    });

    const ctx = gsap.context(() => {
      gsap.to(letters, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.8,
        stagger: 0.03,
        ease: "power3.out",
        delay: delay,
        overwrite: "auto"
      });
    }, containerRef);

    return () => ctx.revert();
  }, [children, delay]);

  // Split string into array of characters, keeping spaces as &nbsp;
  const chars = children.split("");

  return (
    <h3 
      ref={containerRef}
      className={`font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-brand-coffee transition-colors duration-300 ${className}`}
    >
      {chars.map((char, index) => {
        const isSpace = char === " ";
        return (
          <span
            key={index}
            className="animated-letter inline-block"
            style={{ 
              whiteSpace: isSpace ? "pre" : "normal",
              willChange: "transform, opacity, filter" 
            }}
          >
            {isSpace ? " " : char}
          </span>
        );
      })}
    </h3>
  );
};

export default AnimatedH3;
