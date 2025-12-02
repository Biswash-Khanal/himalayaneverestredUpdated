import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import { Lodge } from "@/public/assets/definitions";
import AnimatedStagger from "@/utils/animations/AnimatedStagger";
import AnimatedStaggerItem from "@/utils/animations/AnimatedStaggerItem";

import React from "react";

const WellnessSection = ({ lodge }: { lodge: Lodge }) => {
	return (
		<section
			id="lodges-wellness"
			className="w-full flex flex-col mt-20 gap-10 scroll-mt-40">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2>Wellness</h2>
				<SectionHeaderUnderline />
			</div>

			<AnimatedStagger className="grid grid-cols-2 md:grid-cols-4 mx-auto gap-10 md:gap-15 max-w-[80dvw] md:max-w-[60dvw]">
				{lodge.wellness.map((item, index) => (
					<AnimatedStaggerItem
						key={index}
						className="flex flex-col items-center text-center gap-5 whitespace-pre-line">
						<item.icon className="w-15 h-15 stroke-[0.7] text-theme/80" />
						{item.name}
					</AnimatedStaggerItem>
				))}
			</AnimatedStagger>

			<SectionDividerLine />
		</section>
	);
};

export default WellnessSection;
