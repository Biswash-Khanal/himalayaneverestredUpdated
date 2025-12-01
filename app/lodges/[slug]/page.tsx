import { LodgesData } from "@/public/assets/data";
import DiscoverSection from "@/sections/LodgesPage/BasePage/DiscoverSection";
import ExperiencesSection from "@/sections/LodgesPage/BasePage/ExperiencesSection";
import HeroSection from "@/sections/LodgesPage/BasePage/HeroSection";
import WellnessSection from "@/sections/LodgesPage/BasePage/WellnessSection";

import ScrollToTop from "@/utils/ScrollToTop";

interface LodgePageProps {
	params: Promise<{ slug: string }>;
}

const LodgeSpecificPage = async ({ params }: LodgePageProps) => {
	const { slug } = await params;

	// Find the lodge data based on slug
	const lodge = LodgesData.find((l) => l.slug === slug);

	if (!lodge) {
		return <div>Lodge not found</div>;
	}

	return (
		<>
			{/* <ScrollToTop /> */}
			<HeroSection lodge={lodge} />
			<WellnessSection lodge={lodge} />
			<DiscoverSection lodge={lodge} />
			<ExperiencesSection lodge={lodge} />
		</>
	);
};

export default LodgeSpecificPage;
