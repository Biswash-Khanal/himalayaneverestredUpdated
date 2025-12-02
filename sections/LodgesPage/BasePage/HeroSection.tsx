import HotelLogo from "@/components/HotelLogo";
import SectionDividerLine from "@/components/SectionDividerLine";
import { Lodge } from "@/public/assets/definitions";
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
			className="flex flex-col mt-45 gap-10 scroll-mt-45">
			{/* Header and subtitle */}
			<div className="flex flex-col items-center justify-between max-w-5xl mx-auto px-5">
				<h1 className="w-md md:w-3xl">
					<p className="font-normal md:text-7xl text-center leading-[138%]">
						{lodge.name} <br /> Lodge{" "}
					</p>
					<p className="text-center font-montserrat font-extralight text-sm md:text-base text-foreground py-1">
						{lodge.description}
					</p>
				</h1>
			</div>

			{/* Desktop Layout */}
			<div className="hidden md:flex w-screen">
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

				<div className="flex-1 min-w-0 flex items-center justify-center">
					<HotelLogo
						width={200}
						height={200}
						slug={lodge.slug}
					/>
				</div>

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
					<div className="flex items-center justify-center w-[45vw] h-[30vh]">
						<HotelLogo
							width={200}
							height={200}
							slug={lodge.slug}
						/>
					</div>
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
