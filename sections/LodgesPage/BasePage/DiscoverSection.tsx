import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import { LodgesData } from "@/public/assets/definitions";
import React from "react";

const DiscoverSection = ({ lodge }: { lodge: LodgesData }) => {
	return (
		<section
			id="lodges-discover"
			className="w-full flex flex-col mt-20 gap-10">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2>Discover</h2>
				<SectionHeaderUnderline />
			</div>

			<div className="grid grid-cols-2 md:grid-cols-4 mx-auto gap-10 md:gap-15 max-w-[80dvw] md:max-w-[60dvw]"></div>

			<SectionDividerLine />
		</section>
	);
};

export default DiscoverSection;
