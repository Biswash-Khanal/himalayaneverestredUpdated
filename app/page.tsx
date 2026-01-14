import ExperiencesSection from "@/sections/HomePage/ExperiencesSection";
import GallerySection from "@/sections/HomePage/GallerySection";
import HeroSection from "@/sections/HomePage/HeroSection";
import OurLodgesSection from "@/sections/HomePage/OurLodgesSection";
import AnimatedPage from "@/utils/animations/AnimatedPage";
import AnimatedSection from "@/utils/animations/AnimatedSection";
import BlankSection from "@/sections/HomePage/BlankSection";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: {
		default: "The Himalayan | Luxury Lodges on Everest",
		template: "%s | The Himalayan",
	},
	description:
		"Experience The Himalayan — luxury lodges along the Everest trail in Phakding and Tyangboche. Refined comfort, breathtaking views, and unforgettable journeys await.",
	keywords: [
		"The Himalayan",
		"Luxury Lodges on Everest",
		"Luxury Lodges of Everest",
		"Phakding",
		"Tyangboche",
		"Everest Lodge",
		"Ama Dablam Lodge",
		"Luxury Lodges",
		"Luxury",
		"Lodges in Everest",
		"Luxury Lodges of Everest",
		"Luxurious Lodges",
		"Everest Lodges",
	],
	openGraph: {
		title: "The Himalayan | Luxury Lodges on Everest",
		description:
			"Two luxurious lodges along the Everest trail — where journeys become experiences. Stay at Phakding Lodge or Tyangboche Lodge for an unforgettable Himalayan adventure.",
		url: "https://www.himalayaneverest.com/",
		siteName: "The Himalayan",
		images: [
			{
				url: "/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "The Himalayan Luxury Lodges in Everest",
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "The Himalayan | Luxury Lodges on Everest",
		description:
			"Stay at Phakding Lodge or Tyangboche Lodge — luxury lodges on the Everest trail offering comfort, views, and unforgettable journeys.",
		images: ["/og-image.jpg"],
	},
	robots: {
		index: true,
		follow: true,
	},
};

const HomePage = () => {
	return (
		<AnimatedPage duration={0.8}>
			<HeroSection />

			<AnimatedSection>
				<OurLodgesSection />
			</AnimatedSection>

			<AnimatedSection>
				<ExperiencesSection />
			</AnimatedSection>

			<AnimatedSection>
				<BlankSection />
			</AnimatedSection>

			<AnimatedSection>
				<GallerySection />
			</AnimatedSection>
		</AnimatedPage>
	);
};

export default HomePage;
