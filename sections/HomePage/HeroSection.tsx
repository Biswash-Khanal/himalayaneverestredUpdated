"use client";

import SectionDividerLine from "@/components/SectionDividerLine";
import { HomePageHeroImages } from "@/public/assets/media";
import AnimatedSection from "@/utils/animations/AnimatedSection";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const HeroSection = () => {
	const [index, setIndex] = useState(0);

	const intervalRef = useRef<NodeJS.Timeout | null>(null);

	const startAutoSlide = () => {
		stopAutoSlide();
		intervalRef.current = setInterval(() => {
			setIndex((prev) => (prev + 1) % HomePageHeroImages.length);
		}, 5000);
	};

	const stopAutoSlide = () => {
		if (intervalRef.current) {
			clearInterval(intervalRef.current);
			intervalRef.current = null;
		}
	};

	const resetAutoSlide = () => {
		startAutoSlide();
	};

	const nextImage = () => {
		setIndex((prev) => (prev + 1) % HomePageHeroImages.length);
		resetAutoSlide();
	};

	useEffect(() => {
		startAutoSlide();
		return () => stopAutoSlide();
	});

	const prevImage = () => {
		setIndex(
			(prev) =>
				(prev - 1 + HomePageHeroImages.length) %
				HomePageHeroImages.length
		);
		resetAutoSlide();
	};

	return (
		<section
			id="hero"
			className="w-dvw flex flex-col select-none ">
			<div className="h-svh w-full relative overflow-hidden">
				{/* Crossfade Images */}
				{/* First image for LCP */}
				<Image
					src={HomePageHeroImages[0]}
					alt="Hero"
					priority
					loading="eager"
					sizes="100svh"
					fill
					className="object-cover object-center absolute inset-0"
				/>

				{/* The rest of the images */}
				{HomePageHeroImages.slice(1).map((img, i) => (
					<Image
						key={i + 1}
						src={img}
						alt="Hero"
						sizes="100svh"
						loading="lazy"
						fill
						className={`object-cover object-center absolute inset-0 transition-opacity duration-2000 ease-out ${
							i + 1 === index ? "opacity-100" : "opacity-0"
						}`}
					/>
				))}

				{/* White gradient overlay */}
				<div className="absolute inset-0 bg-linear-to-b from-white/40 from-0% via-transparent via-20% to-transparent " />

				{/* Buttons */}
				<div className="absolute inset-0 flex items-center justify-between px-6">
					<button
						onClick={prevImage}
						className="text-white/80 hover:text-white text-3xl font-bold select-none cursor-pointer">
						‹
					</button>

					<button
						onClick={nextImage}
						className="text-white/80 hover:text-white text-3xl font-bold select-none cursor-pointer">
						›
					</button>
				</div>

				{/* Scroll Indicator */}
				<div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
					<div className="w-7 h-10 border border-background rounded-full flex items-start justify-center">
						<div className="w-1.5 h-4 bg-background rounded-full animate-bounce mt-2" />
					</div>
					<p className="text-sm font text-background tracking-tight ">
						scroll down
					</p>
				</div>
			</div>

			{/* Content Section */}

			<div className="w-full flex flex-col justify-center items-center px-6 text-center py-20">
				<AnimatedSection className="flex flex-col items-center justify-center">
					<span className="block text-xl font-light tracking-widest font-twinkle text-theme/70">
						Welcome to
					</span>
					<br />
					<h1 className="h1 text-shadow-2xs">
						<span className="block py-2 tracking-tighter ">
							THE <br /> HIMALAYAN
						</span>
						<span className="block text-xl md:text-2xl font-light tracking-normal">
							Luxury Lodges Of Everest
						</span>
					</h1>

					<p className="text-center text-sm md:text-base font-extralight leading-relaxed max-w-md md:max-w-xl lg:max-w-2xl">
						At <strong>The Himalayan</strong>, comfort meets
						Everest. Our <strong>Luxury Lodges</strong> in{" "}
						<strong>Phakding</strong> and{" "}
						<strong>Tyangboche</strong> blend warm comfort with
						sweeping mountain views, transforming your journey into
						an unforgettable experience.
					</p>
				</AnimatedSection>
			</div>

			<SectionDividerLine />
		</section>
	);
};

export default HeroSection;
