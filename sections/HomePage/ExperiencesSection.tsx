import ExperiencesCorousel from "@/components/EmblaCarousel";
// import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import { LodgesData } from "@/public/assets/data";




const ExperiencesSection = () => {

	


	// Merge experiences from all lodges
const Experiences = LodgesData.flatMap((lodge) => lodge.experiences);

// Remove duplicates by name
const uniqueExperiences = Array.from(
	new Map(Experiences.map((exp) => [exp.name, exp])).values()
);



	return (
		<section
			id="experiences"
			className="w-full flex flex-col gap-10 mt-20 scroll-mt-30">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2 className="">Experiences</h2>
				<SectionHeaderUnderline />
			</div>
			<div className="flex justify-center">
				<ExperiencesCorousel imageArray={uniqueExperiences} />
			</div>
			{/* <SectionDividerLine /> */}
		</section>
	);
};

export default ExperiencesSection;
