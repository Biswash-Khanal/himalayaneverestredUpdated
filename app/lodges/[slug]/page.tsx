import type { Metadata } from "next";
import { LodgesData } from "@/public/assets/data";
import { LodgePageProps } from "@/public/assets/definitions";
import DiscoverSection from "@/sections/LodgesPage/BasePage/DiscoverSection";
import ExperiencesSection from "@/sections/LodgesPage/BasePage/ExperiencesSection";
import HeroSection from "@/sections/LodgesPage/BasePage/HeroSection";
import WellnessSection from "@/sections/LodgesPage/BasePage/WellnessSection";
import AnimatedPage from "@/utils/animations/AnimatedPage";
import AnimatedSection from "@/utils/animations/AnimatedSection";

// Dynamic metadata for each lodge
export async function generateMetadata({
	params,
}: LodgePageProps): Promise<Metadata> {
	const { slug } = await params;
	const lodge = LodgesData.find((l) => l.slug === slug);

	if (!lodge || !lodge.metadata) return {};

	return {
		title: lodge.metadata.title,
		description: lodge.metadata.description,
		keywords: lodge.metadata.keywords,
		openGraph: {
			title: `${lodge.name} – The Himalayan`,
			description: lodge.metadata.description,
			siteName: "The Himalayan",
			images: [
				{
					url: lodge.metadata.ogImage, // relative path is enough
					width: 1200,
					height: 630,
					alt: lodge.name,
				},
			],
			locale: "en_US",
			type: "website",
		},
		twitter: {
			card: "summary_large_image",
			title: `${lodge.name} – The Himalayan`,
			description: lodge.metadata.description,
			images: [lodge.metadata.ogImage],
		},
		robots: {
			index: true,
			follow: true,
		},
	};
}

const LodgeSpecificPage = async ({ params }: LodgePageProps) => {
	const { slug } = await params;

	const lodge = LodgesData.find((l) => l.slug === slug);

	if (!lodge) {
		return <div>Lodge not found</div>;
	}

	return (
		<AnimatedPage
			duration={0.8}
			className="scroll-mt-45">
			<AnimatedSection delay={0}>
				<HeroSection lodge={lodge} />
			</AnimatedSection>
			<AnimatedSection>
				<WellnessSection lodge={lodge} />
			</AnimatedSection>
			<AnimatedSection>
				<DiscoverSection lodge={lodge} />
			</AnimatedSection>
			<AnimatedSection>
				<ExperiencesSection lodge={lodge} />
			</AnimatedSection>
		</AnimatedPage>
	);
};

export default LodgeSpecificPage;
