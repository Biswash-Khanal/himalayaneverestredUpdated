
import { Lodge } from "@/public/assets/definitions";



const HeroSection = ({ lodge }: { lodge: Lodge }) => {
	return (
		<section
			id="accomodations-hero"
			className="flex flex-col items-center mt-45 gap-10 scroll-mt-45">
			{/* Header and subtitle */}
			<div className="flex flex-col items-center justify-between max-w-5xl">
				<h1 className="w-sm md:w-2xl lg:w-3xl text-center flex flex-col items-center justify-center">
					<p className="font-normal text-3xl md:text-7xl leading-[138%]">
						{lodge.name} <br />Accomodations
					</p>
					<p className="text-center font-montserrat font-extralight text-sm md:text-base text-foreground py-1 px-2">
						{lodge.description}
					</p>
				</h1>
			</div>
            
		</section>
	);
};

export default HeroSection;
