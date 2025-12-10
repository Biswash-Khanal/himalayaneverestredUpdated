import DiscoverCarousel from "@/components/DiscoverCarousel";
// import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";

import { Lodge } from "@/public/assets/definitions";
import React from "react";

const DiscoverSection = ({ lodge }: { lodge: Lodge }) => {
	return (
		<section
			id="lodges-discover"
			className="w-full flex flex-col mt-20 gap-10 scroll-mt-25 relative">
			{/* Carousel container */}
			<div className="relative">
				{/* Header overlay */}
				<div className="absolute top-1/12 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center text-shadow-2xs">
					<h2 className="text-4xl font-bold text-background">
						Discover
					</h2>
					<SectionHeaderUnderline />
				</div>

				{/* Carousel itself */}
				<DiscoverCarousel imageArray={lodge.discover} />
			</div>

			{/* <SectionDividerLine /> */}
		</section>
	);
};

export default DiscoverSection;
