import HotelLogoRound from "@/components/HotelLogoRound";
import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import { InstagramIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

const GallerySection = async() => {
	return (
		<section
			id="instagram"
			className="w-full flex flex-col mt-20 gap-10 ">
			{/* Flex row below the image */}
			<div className="flex flex-col lg:flex-row items-center justify-center gap-6 px-6">
				{/* Logo */}
				<HotelLogoRound
					width={150}
					height={150}
				/>

				{/* Instagram handle */}
				<span className="text-lg lg:text-xl font-light">
					thehimalayan.luxurylodges
				</span>

				{/* Follow button */}
				<Link
					href="https://www.instagram.com/#"
					target="_blank"
					rel="noopener noreferrer">
					<button className="flex items-center gap-2 px-4 py-2 bg-theme rounded-md hover:bg-theme/80 transition-colors duration-300">
						<InstagramIcon className="text-background w-5 h-5 cursor-pointer" />
						<span className="text-background font-medium">
							Follow
						</span>
					</button>
				</Link>
			</div>

			<div>
				<script
					src="https://elfsightcdn.com/platform.js"
					async></script>
				<div
					className="elfsight-app-60d7232e-d0f5-4bcf-bf4e-efb66f4857dd px-20"
					data-elfsight-app-lazy></div>
			</div>

			<SectionDividerLine />
		</section>
	);
};

export default GallerySection;
