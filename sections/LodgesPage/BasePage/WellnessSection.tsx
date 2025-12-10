// import SectionDividerLine from "@/components/SectionDividerLine";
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

			<AnimatedStagger className=" flex flex-wrap justify-center gap-x-5 max-w-lg md:max-w-4xl  md:gap-15  mx-auto">
				{lodge.wellness.map((item, index) => (
					<AnimatedStaggerItem
						key={index}
						className=" min-w-[175] min-h-[175]  flex flex-col items-center text-center gap-5 whitespace-pre-line 
                 ">
						<item.icon className="w-15 h-15 stroke-[0.7] text-theme/80" />
						{item.name}
					</AnimatedStaggerItem>
				))}
			</AnimatedStagger>

			{/* <SectionDividerLine /> */}
		</section>
	);
};

export default WellnessSection;
