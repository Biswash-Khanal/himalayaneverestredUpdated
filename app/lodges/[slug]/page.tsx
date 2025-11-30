import { LodgesData } from "@/public/assets/data";
import HeroSection from "@/sections/LodgesPage/BasePage/HeroSection";


// only if you use client-side hooks; optional otherwise
// adjust path if needed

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
		<HeroSection lodge={lodge}/>
	);
};

export default LodgeSpecificPage;
