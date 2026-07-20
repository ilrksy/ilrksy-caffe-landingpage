import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface RolodexTextProps {
  words: string[];
  interval?: number;
  className?: string;
  wordClassName?: string;
}

export const RolodexText: React.FC<RolodexTextProps> = ({
  words,
  interval = 3000,
  className = "",
  wordClassName = ""
}) => {
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLSpanElement>(null);
  const word1Ref = useRef<HTMLSpanElement>(null);
  const word2Ref = useRef<HTMLSpanElement>(null);
  
  // Keep track of active and next words
  const [currentWord, setCurrentWord] = useState(words[0]);
  const [nextWord, setNextWord] = useState(words[1] || "");

  useEffect(() => {
    if (words.length <= 1) return;

    const timer = setInterval(() => {
      const nextIndex = (index + 1) % words.length;
      
      // Setup the next word in the secondary buffer
      setNextWord(words[nextIndex]);
      
      // Trigger 3D Rolodex Flip Animation
      const w1 = word1Ref.current;
      const w2 = word2Ref.current;
      const container = containerRef.current;

      if (!w1 || !w2) return;

      const tl = gsap.timeline({
        onComplete: () => {
          // Once flipped, update the current active word, swap index, and reset rotation
          setCurrentWord(words[nextIndex]);
          setIndex(nextIndex);
          
          gsap.set(w1, { rotateX: 0, opacity: 1, y: 0 });
          gsap.set(w2, { rotateX: 90, opacity: 0, y: 20 });
        }
      });

      // Animate Container width smoothly to accommodate varying word lengths!
      // This prevents visual jitter or gaps.
      const currentWidth = w1.offsetWidth;
      // Temporarily set next text to measure its width
      gsap.set(w2, { textContent: words[nextIndex], rotateX: 90, opacity: 0 });
      const targetWidth = w2.offsetWidth;
      
      tl.to(container, {
        width: targetWidth,
        duration: 0.5,
        ease: "power2.out"
      }, 0);

      // Old word rotates 90 degrees backward on the X-axis and fades out
      tl.to(w1, {
        rotateX: -90,
        opacity: 0,
        y: -15,
        duration: 0.5,
        ease: "power2.inOut",
        transformOrigin: "50% 50% -10px"
      }, 0);

      // New word flips up from bottom (starts at 90 deg, goes to 0)
      tl.to(w2, {
        rotateX: 0,
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "back.out(1.5)",
        transformOrigin: "50% 50% -10px"
      }, 0.1);

    }, interval);

    return () => clearInterval(timer);
  }, [index, words, interval]);

  // Set initial width on load
  useEffect(() => {
    const w1 = word1Ref.current;
    const container = containerRef.current;
    if (w1 && container) {
      gsap.set(container, { width: w1.offsetWidth });
    }
  }, [currentWord]);

  return (
    <span 
      ref={containerRef}
      className={`inline-block relative select-none vertical-middle ${className}`}
      style={{ 
        perspective: '1200px', 
        transformStyle: 'preserve-3d',
        height: '1.2em',
        lineHeight: '1.2',
        overflow: 'visible',
        verticalAlign: 'bottom'
      }}
    >
      {/* Current word */}
      <span
        ref={word1Ref}
        className={`inline-block absolute left-0 bottom-0 origin-center text-brand-gold font-bold ${wordClassName}`}
        style={{
          backfaceVisibility: 'hidden',
          willChange: 'transform, opacity',
          transformStyle: 'preserve-3d',
          whiteSpace: 'nowrap'
        }}
      >
        {currentWord}
      </span>

      {/* Next word waiting to flip up */}
      <span
        ref={word2Ref}
        className={`inline-block absolute left-0 bottom-0 origin-center text-brand-gold font-bold ${wordClassName}`}
        style={{
          backfaceVisibility: 'hidden',
          willChange: 'transform, opacity',
          transformStyle: 'preserve-3d',
          whiteSpace: 'nowrap',
          transform: 'rotateX(90deg)',
          opacity: 0
        }}
      >
        {nextWord}
      </span>
    </span>
  );
};

export default RolodexText;
