"use client";

import { motion, Variants } from "framer-motion";
import React from "react";

interface AnimatedStaggerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  amount?: number; // viewport amount
}

const AnimatedStagger: React.FC<AnimatedStaggerProps> = ({
  children,
  className = "",
  stagger = 0.12,
  amount = 0.3,
}) => {
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedStagger;
