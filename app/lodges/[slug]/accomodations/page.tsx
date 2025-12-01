//dynamic accomodations page

import { LodgesData } from "@/public/assets/data";
import { LodgePageProps } from "@/public/assets/definitions";

const AccomodationsLodgeSpecificPage = async ({ params }: LodgePageProps) => {
	const { slug } = await params;

	// Find the lodge data based on slug
	const lodge = LodgesData.find((l) => l.slug === slug);

	if (!lodge) {
		return <div>Lodge not found</div>;
	}

	return <div>AccomodationsLodgeSpecificPage{lodge.rooms[0].name}</div>;
};

export default AccomodationsLodgeSpecificPage;
