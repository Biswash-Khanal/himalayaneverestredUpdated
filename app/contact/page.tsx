import { contactInfo } from "@/public/assets/contact";
import { ContactPageImages } from "@/public/assets/media";
import ContactSection from "@/sections/ContactPage/ContactSection";

import HeroSection from "@/sections/ContactPage/HeroSection";
import AnimatedPage from "@/utils/animations/AnimatedPage";
import AnimatedSection from "@/utils/animations/AnimatedSection";

import React from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with The Himalayan luxury lodges. Email, phone, WhatsApp, and location details for our lodges in Phakding and Tyangboche along the Everest trail.",
  keywords: [
    "The Himalayan",
    "Contact",
    "Luxury Lodges on Everest",
    "Phakding",
    "Tyangboche",
    "Everest Lodges",
    "Ama Dablam Lodge",
    "Email",
    "Phone",
  ],
  openGraph: {
    title: "Contact Us – The Himalayan",
    description:
      "Get in touch with The Himalayan luxury lodges. Email, phone, WhatsApp, and location details for our lodges in Phakding and Tyangboche.",
    siteName: "The Himalayan",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Contact The Himalayan Lodges",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us – The Himalayan",
    description:
      "Get in touch with The Himalayan luxury lodges. Email, phone, WhatsApp, and location details for our lodges in Phakding and Tyangboche.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

const ContactPage = () => {
	return (
		<AnimatedPage duration={0.8} >
			<AnimatedSection>
				<HeroSection ContactPageImages={ContactPageImages} />
			</AnimatedSection>
			<AnimatedSection>
				<ContactSection contactInfo={contactInfo} />
			</AnimatedSection>
		</AnimatedPage>
	);
};

export default ContactPage;
