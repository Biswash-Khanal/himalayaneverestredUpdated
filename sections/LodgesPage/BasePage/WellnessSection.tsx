import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import { LodgesDataType } from "@/public/assets/definitions";
import React from "react";

const WellnessSection = ({ lodge }: { lodge: LodgesDataType }) => {
	return (
		<section
			id="lodges-wellness"
			className="w-full flex flex-col mt-20 gap-10">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2>Wellness</h2>
				<SectionHeaderUnderline />
			</div>

			<div className="grid grid-cols-2 md:grid-cols-4 mx-auto gap-10 md:gap-15 max-w-[80dvw] md:max-w-[60dvw]">
				{lodge.wellness.map((item, index) => (
					<div
						key={index}
						className="flex flex-col items-center text-center gap-5 whitespace-pre-line">
						<item.icon className="w-15 h-15 stroke-[0.7] text-theme/80" />
						{item.name}
					</div>
				))}
			</div>

			<SectionDividerLine />
		</section>
	);
};

export default WellnessSection;
