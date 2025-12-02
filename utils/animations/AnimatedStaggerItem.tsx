"use client";

import { motion, Variants } from "framer-motion";
import React from "react";

interface AnimatedStaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

const AnimatedStaggerItem: React.FC<AnimatedStaggerItemProps> = ({
  children,
  className = "",
}) => {
  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <motion.div variants={item} className={className}>
      {children}
    </motion.div>
  );
};

export default AnimatedStaggerItem;
