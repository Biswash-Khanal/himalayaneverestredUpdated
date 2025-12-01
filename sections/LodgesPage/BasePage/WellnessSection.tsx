import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import { LodgesData } from "@/public/assets/definitions";
import React from "react";

const WellnessSection = ({ lodge }: { lodge: LodgesData }) => {
	return (
		<section
			id="our-lodges"
			className="w-full flex flex-col mt-30 gap-10 ">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2 className="">Wellness</h2>
				<SectionHeaderUnderline />
			</div>



			<SectionDividerLine />
		</section>
	);
};

export default WellnessSection;
