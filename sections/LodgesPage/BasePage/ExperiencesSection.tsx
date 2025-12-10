import ExperiencesCorousel from "@/components/EmblaCarousel";
// import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import { Lodge } from "@/public/assets/definitions";

import React from "react";

const ExperiencesSection = ({ lodge }: { lodge: Lodge }) => {
	return (
		<section
			id="lodges-experiences"
			className="w-full flex flex-col gap-10 my-20 scroll-mt-35">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2 className="">Experiences</h2>
				<SectionHeaderUnderline />
			</div>
			<div className="flex justify-center">
				<ExperiencesCorousel imageArray={lodge.experiences} />
			</div>
			{/* <SectionDividerLine /> */}
			<hr className="border-theme border-t-2 w-[90dvw] mx-auto" />
		</section>
	);
};

export default ExperiencesSection;
