"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

type Props = {
  text: string;
  className?: string;
};

const ScrollRevealText = ({ text, className }: Props) => {
  const ref = useRef<HTMLHeadingElement>(null);

  // 0 when the heading's top reaches 90% down the viewport, 1 when its bottom reaches 40%
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.4"],
  });

  const words = text.split(" ");

  return (
    <h2 ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </h2>
  );
};

type WordProps = {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
};

const Word = ({ children, progress, range }: WordProps) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    // motion-reduce: users who turn off motion see the text fully dark
    <motion.span style={{ opacity }} className="motion-reduce:opacity-100!">
      {children}{" "}
    </motion.span>
  );
};

export default ScrollRevealText;
