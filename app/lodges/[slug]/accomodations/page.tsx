//dynamic accomodations page

import RoomCarousal from "@/components/RoomCarousel";
import { LodgesData } from "@/public/assets/data";
import { LodgePageProps } from "@/public/assets/definitions";
import HeroSection from "@/sections/LodgesPage/AccomodationsPage/HeroSection";
import RoomsSection from "@/sections/LodgesPage/AccomodationsPage/RoomsSection";

const AccomodationsLodgeSpecificPage = async ({ params }: LodgePageProps) => {
	const { slug } = await params;

	// Find the lodge data based on slug
	const lodge = LodgesData.find((l) => l.slug === slug);

	if (!lodge) {
		return <div>Lodge not found</div>;
	}

	return (
		<>
			<HeroSection lodge={lodge} />
			<RoomsSection lodge={lodge} />
		</>
	);
};

export default AccomodationsLodgeSpecificPage;
