"use client";

import { Fragment, cloneElement, isValidElement, useRef, type ReactNode, type ReactElement } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type Props = {
  children: ReactNode;
  as?: HeadingTag;
  className?: string;
};

type ElementWithChildren = ReactElement<{ children?: ReactNode }>;

// Count the words in plain text, nested tags included (e.g. <span>, <br />)
const countWords = (node: ReactNode): number => {
  if (typeof node === "string" || typeof node === "number") {
    return String(node).split(/\s+/).filter(Boolean).length;
  }
  if (Array.isArray(node)) return node.reduce((n: number, child: ReactNode) => n + countWords(child), 0);
  if (isValidElement(node)) return countWords((node as ElementWithChildren).props.children);
  return 0;
};

const ScrollRevealText = ({ children, as: Tag = "h2", className }: Props) => {
  const ref = useRef<HTMLHeadingElement>(null);

  // 0 when the heading's top reaches 90% down the viewport, 1 when its bottom reaches 40%
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.4"],
  });

  const total = countWords(children) || 1;
  let index = 0;

  // Wrap each word in an animated span; keep spaces and tags as they are
  const render = (node: ReactNode): ReactNode => {
    if (typeof node === "string" || typeof node === "number") {
      return String(node)
        .split(/(\s+)/)
        .map((part, i) => {
          if (!part || /^\s+$/.test(part)) return part;
          const start = index++ / total;
          return (
            <Word key={i} progress={scrollYProgress} range={[start, start + 1 / total]}>
              {part}
            </Word>
          );
        });
    }
    if (Array.isArray(node)) {
      return node.map((child, i) => <Fragment key={i}>{render(child)}</Fragment>);
    }
    if (isValidElement(node)) {
      const el = node as ElementWithChildren;
      if (el.props.children == null) return el; // e.g. <br />
      return cloneElement(el, undefined, render(el.props.children));
    }
    return node;
  };

  return (
    <Tag ref={ref} className={className}>
      {render(children)}
    </Tag>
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
      {children}
    </motion.span>
  );
};

export default ScrollRevealText;
