import HotelLogo from "@/components/HotelLogo";
import { LodgesData } from "@/public/assets/definitions";
import Image from "next/image";
import React from "react";

const HeroSection = ({ lodge }: { lodge: LodgesData }) => {
	//HeroSection images split

	const leftImages = lodge.heroImages.slice(0, 2);
	const rightImages = lodge.heroImages.slice(2, 4);

	return (
		<section className="flex flex-col mt-45  ">
			{/* Header and subtitle*/}
			<div className="   flex flex-col items-center justify-between pb-1">
				<h1 className="w-3xl">
					<p className="font-normal md:text-7xl text-center leading-[138%] ">
						{lodge.name} <br /> Lodge{" "}
					</p>
					<p className="text-center font-montserrat font-extralight text-base text-foreground py-1">
						{lodge.description}
					</p>
				</h1>

			</div>
			{/* Logos and Images */}
			<div className="flex justify-center items-center gap-10">
				{leftImages.map((img, index) => (
					<div
						key={index}
						className="w-100 h-100 relative">
						<Image
							src={img}
							alt={`image for ${lodge.name} lodge`}
							fill
							className="object-cover"
                            sizes="100vw"
						/>
					</div>
				))}
				<HotelLogo width={200} height={200} slug={lodge.slug} />
				{rightImages.map((img, index) => (
					<div
						key={index}
						className="w-100 h-100 relative">
						<Image
							src={img}
							alt={`image for ${lodge.name} lodge`}
							fill
							className="object-cover"
                            sizes="100vw"
						/>
					</div>
				))}
			</div>

		</section>
	);
};

export default HeroSection;
