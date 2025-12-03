//dynamic accomodations page

import { LodgesData } from "@/public/assets/data";
import { LodgePageProps } from "@/public/assets/definitions";
import HeroSection from "@/sections/LodgesPage/AccomodationsPage/HeroSection";
import RoomsSection from "@/sections/LodgesPage/AccomodationsPage/RoomsSection";
import AnimatedPage from "@/utils/animations/AnimatedPage";
import AnimatedSection from "@/utils/animations/AnimatedSection";

const AccomodationsLodgeSpecificPage = async ({ params }: LodgePageProps) => {
	const { slug } = await params;

	// Find the lodge data based on slug
	const lodge = LodgesData.find((l) => l.slug === slug);

	if (!lodge) {
		return <div>Lodge not found</div>;
	}

	return (
		<AnimatedPage duration={0.8} className="scroll-mt-45">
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
