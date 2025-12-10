import HotelLogo from "@/components/HotelLogo";
// import SectionDividerLine from "@/components/SectionDividerLine";
import { Lodge } from "@/public/assets/definitions";
import AnimatedPulse from "@/utils/animations/AnimatedPulse";
import Image from "next/image";
import Link from "next/link";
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
  <span className="block text-lg md:text-xl font-light tracking-widest font-twinkle text-theme/70">
    At our
  </span>
  <br />
  <h1 className="flex flex-col items-center text-center mt-2 text-shadow-2xs">
    <span className="block text-4xl md:text-6xl lg:text-7xl font-normal leading-snug">
      {lodge.name} <br /> Lodge
    </span>
    <span className="block mt-2 text-sm md:text-base font-extralight font-montserrat text-foreground max-w-md md:max-w-xl lg:max-w-2xl">
      {lodge.description}
    </span>
  </h1>
</div>


			{/* Desktop Layout */}
			<div className="hidden lg:flex w-screen gap-2 px-2">
				{leftImages.map((img, index) => (
					<div
						key={index}
						className="flex-1 min-w-0 h-[60svh] relative">
						<Image
							src={img}
							alt={`image for ${lodge.name} lodge`}
							fill
							className="object-cover"
							sizes="60vw"
							priority
						/>
					</div>
				))}

				<div className="flex-1 flex-col gap-10 min-w-0 flex items-center justify-around">
					<HotelLogo
						width={150}
						height={150}
						// slug={lodge.slug}
						name={lodge.name}
					/>
					<AnimatedPulse>
						<Link href={`/lodges/${lodge.slug}/accomodations`}>
							<p className="text-theme text-center  text-xl">
								View <br /> Accomodations
							</p>
						</Link>
					</AnimatedPulse>
				</div>

				{rightImages.map((img, index) => (
					<div
						key={index}
						className="flex-1 min-w-0 h-[60svh] relative">
						<Image
							src={img}
							alt={`image for ${lodge.name} lodge`}
							fill
							className="object-cover"
							sizes="60vw"
							priority
						/>
					</div>
				))}
			</div>

			{/* Mobile Layout */}
			<div className="flex flex-col lg:hidden justify-around">
				{/* Top row – first 2 images */}
				<div className="flex justify-center gap-4">
					{leftImages.map((img, index) => (
						<div
							key={index}
							className="w-[45vw] h-[40svh] relative">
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
				<div className="flex justify-around items-center ">
					<div className="flex items-center justify-center p-5 ">
						<HotelLogo
							width={150}
							height={150}
							// slug={lodge.slug}
							name={lodge.name}
						/>
					</div>
					<AnimatedPulse>
						<Link href={`/lodges/${lodge.slug}/accomodations`}>
							<p className="font-montserrat text-theme text-center  text-xl ">
								View <br /> Accomodations
							</p>
						</Link>
					</AnimatedPulse>
				</div>

				{/* Bottom row – last 2 images */}
				<div className="flex justify-center gap-4">
					{rightImages.map((img, index) => (
						<div
							key={index}
							className="w-[45vw] h-[40svh] relative">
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
			{/* <SectionDividerLine /> */}
		</section>
	);
};

export default HeroSection;
