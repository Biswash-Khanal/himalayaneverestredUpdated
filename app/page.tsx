"use client";
import HeroSection from "@/sections/HomePage/HeroSection";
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
		</>
	);
};

export default HomePage;
