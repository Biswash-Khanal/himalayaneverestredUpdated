"use client";

import HotelLogoRound from "@/components/HotelLogoRound";
import SectionDividerLine from "@/components/SectionDividerLine";

import { InstagramIcon } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

const GallerySection = () => {
	useEffect(() => {
		// Inject Elfsight script only on client
		const script = document.createElement("script");
		script.src = "https://elfsightcdn.com/platform.js";
		script.async = true;
		document.body.appendChild(script);

		// Cleanup optional
		return () => {
			document.body.removeChild(script);
		};
	}, []);

	return (
		<section id="instagram" className="w-full flex flex-col mt-20 gap-10">
			<div className="flex flex-col lg:flex-row items-center justify-center gap-6 px-6">
				<HotelLogoRound width={150} height={150} />
				<span className="text-lg lg:text-xl font-light">
					thehimalayan.luxurylodges
				</span>

				<Link
					href="https://www.instagram.com/#"
					target="_blank"
					rel="noopener noreferrer">
					<button className="flex items-center gap-2 px-4 py-2 bg-theme rounded-md hover:bg-theme/80 transition-colors duration-300">
						<InstagramIcon className="text-background w-5 h-5" />
						<span className="text-background font-medium">Follow</span>
					</button>
				</Link>
			</div>

			{/* Elfsight container — safe, no hydration issues */}
			<div
				className="elfsight-app-2fba3b46-e4d6-4533-8ba0-044c89ca7739"
				data-elfsight-app-lazy></div>

			<SectionDividerLine />
		</section>
	);
};

export default GallerySection;
