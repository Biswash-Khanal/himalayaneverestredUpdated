"use client";

import HotelLogoRound from "@/components/HotelLogoRound";
// import SectionDividerLine from "@/components/SectionDividerLine";

import { InstagramIcon } from "lucide-react";
import { ElfsightWidget } from "next-elfsight-widget";
import Link from "next/link";

const GallerySection = () => {
	return (
		<section
			id="gallery"
			className="w-full flex flex-col mt-20 gap-10 scroll-mt-30">
			<div className="flex flex-col lg:flex-row items-center justify-center gap-6 px-6">
				<HotelLogoRound
					width={150}
					height={150}
				/>
				<span className="text-lg lg:text-xl font-light">
					thehimalayan.luxurylodges
				</span>

				<Link
					href="https://www.instagram.com/thehimalayan.luxurylodges/"
					target="_blank"
					rel="noopener noreferrer">
					<button className="flex items-center gap-2 px-4 py-2 bg-theme rounded-md hover:bg-theme/80 transition-colors duration-500 cursor-pointer">
						<InstagramIcon className="text-background w-5 h-5" />
						<span className="text-background font-medium">
							Follow
						</span>
					</button>
				</Link>
			</div>

			<div>
				<ElfsightWidget widgetId="2fba3b46-e4d6-4533-8ba0-044c89ca7739" />
			</div>

			{/* <SectionDividerLine /> */}
			<hr className="mb-10 border-theme border-t-2 w-[90dvw] mx-auto" />
		</section>
	);
};

export default GallerySection;
