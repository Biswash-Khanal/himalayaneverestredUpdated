
import { LodgesData } from "@/public/assets/data";
import { LodgePageProps } from "@/public/assets/definitions";
import DiscoverSection from "@/sections/LodgesPage/BasePage/DiscoverSection";
import ExperiencesSection from "@/sections/LodgesPage/BasePage/ExperiencesSection";
import HeroSection from "@/sections/LodgesPage/BasePage/HeroSection";
import WellnessSection from "@/sections/LodgesPage/BasePage/WellnessSection";
import AnimatedPage from "@/utils/animations/AnimatedPage";
import AnimatedSection from "@/utils/animations/AnimatedSection";

const LodgeSpecificPage = async ({ params }: LodgePageProps) => {
	const { slug } = await params;

	// Find the lodge data based on slug
	const lodge = LodgesData.find((l) => l.slug === slug);

	if (!lodge) {
		return <div>Lodge not found</div>;
	}

	return (
		<AnimatedPage duration={0.8} className="scroll-mt-45" >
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
