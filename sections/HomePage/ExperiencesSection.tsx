import ExperiencesCorousel from "@/components/ExperiencesCorousel";
import SectionDividerLine from "@/components/SectionDividerLine";
import React from "react";

const ExperiencesSection = () => {
	return (
		<section
			id="experiences"
			className="flex flex-col gap-20 py-20">
			<h2>Experiences</h2>
			<div className="flex justify-center">
				<ExperiencesCorousel />
			</div>
			<SectionDividerLine />
		</section>
	);
};

export default ExperiencesSection;
