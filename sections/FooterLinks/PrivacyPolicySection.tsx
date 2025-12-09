"use client";

import { privacyPolicyContent } from "@/public/assets/privacyPolicyContent";
import { motion } from "framer-motion";
import React from "react";

const PrivacyPolicySection = () => {
	return (
		<section className="w-dvw min-h-dvh bg-background px-6 my-40 flex justify-center">
			<div className="max-w-3xl">
				{/* Header */}
				<motion.h1
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease: "easeOut" }}
					className="text-4xl font-bold text-theme mb-8 tracking-tight text-center">
					Privacy Policy
				</motion.h1>

				{/* Sections */}
				<motion.div
					initial="hidden"
					whileInView="show"
					viewport={{ once: true }}
					variants={{
						hidden: {},
						show: { transition: { staggerChildren: 0.1 } },
					}}
					className="space-y-10">
					{privacyPolicyContent.map((section, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}>
							<p className="text-2xl font-semibold text-theme mb-2 leading-15">
								{section.title}
							</p>

							<div className="text-foreground/80 leading-relaxed space-y-2">
								{section.body.split("\n").map((line, i) => {
									const trimmed = line.trim();
									if (!trimmed) return null;

									// render bullets starting with "-" as <li>
									if (trimmed.startsWith("-")) {
										return (
											<ul
												key={i}
												className="ml-5 list-disc">
												<li>
													{trimmed.slice(1).trim()}
												</li>
											</ul>
										);
									}

									return <p key={i}>{trimmed}</p>;
								})}
							</div>
						</motion.div>
					))}
				</motion.div>
			</div>
		</section>
	);
};

export default PrivacyPolicySection;
