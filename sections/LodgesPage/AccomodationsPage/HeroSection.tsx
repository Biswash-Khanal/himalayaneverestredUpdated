import SectionDividerLine from "@/components/SectionDividerLine";
import { Lodge } from "@/public/assets/definitions";



const HeroSection = ({ lodge }: { lodge: Lodge }) => {
	return (
		<section
			id="accomodations-hero"
			className="flex flex-col mt-45 gap-10">
			{/* Header and subtitle */}
			<div className="flex flex-col items-center justify-between">
				<h1 className="w-md md:w-3xl">
					<p className="font-normal md:text-7xl text-center leading-[138%]">
						{lodge.name} <br /> Accomodations{" "}
					</p>
					<p className="text-center font-montserrat font-extralight text-sm md:text-base text-foreground py-1">
						{lodge.description}
					</p>
				</h1>
			</div>
            
		</section>
	);
};

export default HeroSection;
