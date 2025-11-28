import ExperiencesCorousel from "@/components/ExperiencesCorousel";
import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import React from "react";

const ExperiencesSection = () => {
	return (
		<section
			id="experiences"
			className="w-full flex flex-col gap-10 pt-20">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2 className="">Experiences</h2>
				<SectionHeaderUnderline/>
			</div>
			<div className="flex justify-center">
				<ExperiencesCorousel />
			</div>
			<SectionDividerLine />
		</section>
	);
};

export default ExperiencesSection;
