"use client";

import React from "react";

import type { Metadata } from "next";
import AccessibilitySection from "@/sections/FooterLinks/AccessibilitySection";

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
	return <AccessibilitySection />;
};

export default page;
