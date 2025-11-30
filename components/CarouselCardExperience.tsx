import { ExperienceSlide } from "@/public/assets/definitions";
import Image from "next/image";

const CarouselCardExperience = ({ image, experienceName }: ExperienceSlide) => {
	return (
		<div
			className="
        group relative 
        w-full h-full
        select-none
        overflow-hidden
      ">
			{/* IMAGE */}
			<Image
				src={image}
        sizes="100dvw"
				alt={`Photo showing ${experienceName}`}
				fill
				className="
          object-cover object-center
          transition-all duration-500 
          group-hover:scale-110 group-hover:brightness-110
        "
			/>

			{/* DARK OVERLAY (desktop only) */}
			<div
				className="
    absolute inset-0
    bg-linear-to-b 
    from-white via-white/0 to-white/10
    transition-opacity duration-500
    group-hover:opacity-0
  "
			/>

			{/* TEXT */}
			<p
				className="
          absolute top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          text-white tracking-widest  
          text-md md:text-lg lg:text-xl

          /* Mobile readability (no overlay) */
          drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]
          md:drop-shadow-none
        ">
				{experienceName}
			</p>
		</div>
	);
};

export default CarouselCardExperience;
