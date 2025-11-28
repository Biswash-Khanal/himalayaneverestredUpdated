"use client";
import ExperiencesSection from "@/sections/HomePage/ExperiencesSection";
import GallerySection from "@/sections/HomePage/GallerySection";
import HeroSection from "@/sections/HomePage/HeroSection";
import InstagramSection from "@/sections/HomePage/InstagramSection";
import OurLodgesSection from "@/sections/HomePage/OurLodgesSection";
import React, { useEffect } from "react";

const HomePage = () => {
	useEffect(() => {
		// Scroll to top after page load
		window.scrollTo(0, 0);
	}, []);
	return (
		<>
			<HeroSection />

			<OurLodgesSection />

			<ExperiencesSection />

			<InstagramSection/>

			<GallerySection/>


		</>
	);
};

export default HomePage;
