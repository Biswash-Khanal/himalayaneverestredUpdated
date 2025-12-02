import HotelLogo from "@/components/HotelLogo";
import SectionDividerLine from "@/components/SectionDividerLine";
import { Lodge } from "@/public/assets/definitions";
import AnimatedPulse from "@/utils/animations/AnimatedPulse";
import AnimatedStagger from "@/utils/animations/AnimatedStagger";
import AnimatedStaggerItem from "@/utils/animations/AnimatedStaggerItem";

import Image from "next/image";
import React from "react";

const HeroSection = ({ lodge }: { lodge: Lodge }) => {
	const leftImages = lodge.heroImages.slice(0, 2);
	const rightImages = lodge.heroImages.slice(2, 4);

	return (
		<section
			id="lodges-hero"
			className="flex flex-col items-center mt-45 gap-10 scroll-mt-45">
			{/* Header and subtitle */}
			<div className="flex flex-col items-center justify-between max-w-5xl">
				<h1 className="w-sm md:w-2xl lg:3xl flex flex-col items-center">
					<p className="font-normal md:text-7xl text-center leading-[138%]">
						{lodge.name} <br /> Lodge{" "}
					</p>
					<p className="text-center font-montserrat font-extralight text-sm md:text-base text-foreground py-1">
						{lodge.description}
					</p>
				</h1>
			</div>

			{/* Desktop Layout */}
			<div className="hidden md:flex w-screen gap-2 px-2">
				{leftImages.map((img, index) => (
					<div
						key={index}
						className="flex-1 min-w-0 h-[60vh] relative">
						<Image
							src={img}
							alt={`image for ${lodge.name} lodge`}
							fill
							className="object-cover"
							sizes="33vw"
						/>
					</div>
				))}

				<AnimatedPulse className="flex-1 min-w-0 flex items-center justify-center">
					<HotelLogo
						width={200}
						height={200}
						slug={lodge.slug}
					/>
				</AnimatedPulse>

				{rightImages.map((img, index) => (
					<div
						key={index}
						className="flex-1 min-w-0 h-[60vh] relative">
						<Image
							src={img}
							alt={`image for ${lodge.name} lodge`}
							fill
							className="object-cover"
							sizes="33vw"
						/>
					</div>
				))}
			</div>

			{/* Mobile Layout */}
			<div className="flex flex-col md:hidden justify-around">
				{/* Top row – first 2 images */}
				<div className="flex justify-center gap-4">
					{leftImages.map((img, index) => (
						<div
							key={index}
							className="w-[45vw] h-[40vh] relative">
							<Image
								src={img}
								alt={`image for ${lodge.name} lodge`}
								fill
								className="object-cover"
								sizes="45vw"
							/>
						</div>
					))}
				</div>

				{/* Middle row – centered logo */}
				<div className="flex justify-center">
					<AnimatedPulse className="flex items-center justify-center w-[45vw] h-[30vh]">
						<HotelLogo
							width={200}
							height={200}
							slug={lodge.slug}
						/>
					</AnimatedPulse>
				</div>

				{/* Bottom row – last 2 images */}
				<div className="flex justify-center gap-4">
					{rightImages.map((img, index) => (
						<div
							key={index}
							className="w-[45vw] h-[40vh] relative">
							<Image
								src={img}
								alt={`image for ${lodge.name} lodge`}
								fill
								className="object-cover"
								sizes="45vw"
							/>
						</div>
					))}
				</div>
			</div>
				<SectionDividerLine />
		</section>
	);
};

export default HeroSection;
