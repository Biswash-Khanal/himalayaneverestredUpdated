"use client";

import React from "react";
import { motion } from "framer-motion";
import { accessibilityContent } from "@/public/assets/accessibilityContent";

import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Accessibility Statement",
	description:
		"Read the Accessibility Statement for The Himalayan luxury lodges along the Everest trail, covering policies and usage guidelines.",
	keywords: [
		"The Himalayan",
		"Terms and Conditions",
		"Privacy Policy",
		"Accessibility Statement",
		"Luxury Lodges on Everest",
	],
	openGraph: {
		title: "Accessibility Statement – The Himalayan",
		description:
			"Read the Accessibility Statement for The Himalayan luxury lodges along the Everest trail.",
		siteName: "The Himalayan",
		images: [
			{
				url: "/og-image.jpg", // or a dedicated OG image for legal pages
				width: 1200,
				height: 630,
				alt: "The Himalayan Accessibility Statement",
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Accessibility Statement – The Himalayan",
		description:
			"Read the Accessibility Statement for The Himalayan luxury lodges along the Everest trail.",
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
					Accessibility Statement
				</motion.h1>

				{/* Sections */}
				<div className="space-y-10">
					{accessibilityContent.map((section, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{
								duration: 0.6,
								ease: "easeOut",
								delay: index * 0.1,
							}}
							viewport={{ once: true }}>
							<p className="text-2xl font-semibold text-theme mb-2">
								{section.title}
							</p>

							<p className="text-foreground/80 leading-relaxed">
								{section.body}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default page;
