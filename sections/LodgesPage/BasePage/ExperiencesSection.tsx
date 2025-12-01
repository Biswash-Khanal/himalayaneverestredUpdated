import ExperiencesCorousel from "@/components/EmblaCarousel";
import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import { LodgesDataType } from "@/public/assets/definitions";
import { ExperiencesImages } from "@/public/assets/media";
import React from "react";

const ExperiencesSection = ({ lodge }: { lodge: LodgesDataType }) => {
	return (
		<section
			id="lodges-experiences"
			className="w-full flex flex-col gap-10 mt-20">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2 className="">Experiences</h2>
				<SectionHeaderUnderline/>
			</div>
			<div className="flex justify-center">
				<ExperiencesCorousel imageArray={ExperiencesImages} />
			</div>
			<SectionDividerLine />
		</section>
	);
};

export default ExperiencesSection;
