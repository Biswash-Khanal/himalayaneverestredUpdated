"use client";

import { motion } from "framer-motion";
import React, { ReactNode } from "react";

interface PulsingWrapperProps {
	children: ReactNode;
	scale?: number; // Max scale factor
	duration?: number; // Duration of one pulse cycle in seconds
	className?: string; // Optional class for styling
	delay?: number; // Optional delay before starting
}

const AnimatedPulse: React.FC<PulsingWrapperProps> = ({
	children,
	scale = 1.1,
	duration = 2,
	delay = 0,
	className = "",
}) => {
	return (
		<motion.div
			className={className}
			animate={{ scale: [1, scale, 1] }}
			transition={{
				duration,
				repeat: Infinity,
				repeatType: "loop",
				ease: "easeInOut",
				delay,
			}}>
			{children}
		</motion.div>
	);
};

export default AnimatedPulse;
