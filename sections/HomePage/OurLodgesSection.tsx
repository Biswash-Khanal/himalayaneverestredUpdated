import LodgeCard from "@/components/LodgeCard";
import SectionDividerLine from "@/components/SectionDividerLine";
import { Lodges } from "@/public/assets/data";
import React from "react";

const OurLodgesSection = () => {
	return (
		<section
			id="our-lodges"
			className="w-full py-20 flex flex-col">
			<div className="max-w-7xl mx-auto">
				<h2 className="section-title">Our Lodges</h2>
			</div>
			<div className="flex w-full flex-wrap mx-auto py-20">
				{Lodges.map((lodge) => (
					<LodgeCard
						key={lodge.id}
						name={lodge.name}
						description={lodge.description}
						image={lodge.image}
					/>
				))}
			</div>

			<SectionDividerLine />
		</section>
	);
};

export default OurLodgesSection;
