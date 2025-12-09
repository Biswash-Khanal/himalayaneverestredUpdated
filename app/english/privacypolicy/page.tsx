"use client";

import React from "react";
import { motion } from "framer-motion";
import { privacyPolicyContent } from "@/public/assets/privacyPolicyContent";

import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Privacy Policy",
	description:
		"Read the Privacy Policy for The Himalayan luxury lodges along the Everest trail, covering policies and usage guidelines.",
	keywords: [
		"The Himalayan",
		"Terms and Conditions",
		"Privacy Policy",
		"Accessibility Statement",
		"Luxury Lodges on Everest",
	],
	openGraph: {
		title: "Privacy Policy – The Himalayan",
		description:
			"Read the Privacy Policy for The Himalayan luxury lodges along the Everest trail.",
		siteName: "The Himalayan",
		images: [
			{
				url: "/og-image.jpg", // or a dedicated OG image for legal pages
				width: 1200,
				height: 630,
				alt: "The Himalayan Privacy Policy",
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Privacy Policy – The Himalayan",
		description:
			"Read the Privacy Policy for The Himalayan luxury lodges along the Everest trail.",
		images: ["/og-image.jpg"],
	},
	robots: { index: true, follow: true },
};

const page = () => {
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

export default page;
