//dynamic accomodations page

import { LodgesData } from "@/public/assets/data";
import { LodgePageProps } from "@/public/assets/definitions";
import HeroSection from "@/sections/LodgesPage/AccomodationsPage/HeroSection";
import RoomsSection from "@/sections/LodgesPage/AccomodationsPage/RoomsSection";
import AnimatedPage from "@/utils/animations/AnimatedPage";
import AnimatedSection from "@/utils/animations/AnimatedSection";
import { Metadata } from "next";

// Dynamic metadata for accommodations page
export async function generateMetadata({
	params,
}: LodgePageProps): Promise<Metadata> {
	const { slug } = await params;
	const lodge = LodgesData.find((l) => l.slug === slug);

	if (!lodge || !lodge.metadata) return {};

	return {
		title: `${lodge.name} Accommodations`,
		description: `Explore the accommodations at ${lodge.name} Lodge. Luxury rooms, suites, and amenities along the Everest trail for a memorable Himalayan experience.`,
		keywords: [
			...lodge.metadata.keywords,
			"Accommodations",
			"Rooms",
			"Suites",
			"Luxury Stays",
		],
		openGraph: {
			title: `${lodge.name} Accommodations – The Himalayan`,
			description: `Explore the accommodations at ${lodge.name} Lodge. Luxury rooms, suites, and amenities along the Everest trail.`,
			siteName: "The Himalayan",
			images: [
				{
					url: lodge.metadata.ogImage, // reuse lodge OG image or create a separate one
					width: 1200,
					height: 630,
					alt: `${lodge.name} Accommodations`,
				},
			],
			locale: "en_US",
			type: "website",
		},
		twitter: {
			card: "summary_large_image",
			title: `${lodge.name} Accommodations – The Himalayan`,
			description: `Explore the accommodations at ${lodge.name} Lodge. Luxury rooms, suites, and amenities along the Everest trail.`,
			images: [lodge.metadata.ogImage],
		},
		robots: { index: true, follow: true },
	};
}

const AccomodationsLodgeSpecificPage = async ({ params }: LodgePageProps) => {
	const { slug } = await params;

	// Find the lodge data based on slug
	const lodge = LodgesData.find((l) => l.slug === slug);

	if (!lodge) {
		return <div>Lodge not found</div>;
	}

	return (
		<AnimatedPage
			duration={0.8}
			className="scroll-mt-45">
			<AnimatedSection>
				<HeroSection lodge={lodge} />
			</AnimatedSection>
			<AnimatedSection>
				<RoomsSection lodge={lodge} />
			</AnimatedSection>
		</AnimatedPage>
	);
};

export default AccomodationsLodgeSpecificPage;
