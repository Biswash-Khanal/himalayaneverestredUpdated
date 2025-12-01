import DiscoverCarousel from "@/components/DiscoverCarousel";
import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";

import {  LodgesDataType } from "@/public/assets/definitions";
import React from "react";

const DiscoverSection = ({ lodge }: { lodge: LodgesDataType }) => {
	return (
		<section
			id="lodges-discover"
			className="w-full flex flex-col mt-20 gap-10">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2>Discover</h2>
				<SectionHeaderUnderline />
			</div>

			<div>
                <DiscoverCarousel imageArray={lodge.discover} />
            </div>

			<SectionDividerLine />
		</section>
	);
};

export default DiscoverSection;
