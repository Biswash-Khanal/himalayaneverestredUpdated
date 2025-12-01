import LodgeCard from "@/components/LodgeCard";
import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import { LodgesData } from "@/public/assets/data";

import React from "react";

const OurLodgesSection = () => {
	return (
		<section
			id="our-lodges"
			className="w-full flex flex-col mt-20 gap-10 ">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2 className="">Our Lodges</h2>
				<SectionHeaderUnderline />
			</div>
			<div className="flex w-full flex-wrap mx-auto ">
				{LodgesData.map((lodge) => (
					<LodgeCard
						key={lodge.slug}
						name={lodge.name}
						description={lodge.description}
						image={lodge.baseImage}
						url={lodge.url}
					/>
				))}
			</div>

			<SectionDividerLine />
		</section>
	);
};

export default OurLodgesSection;
