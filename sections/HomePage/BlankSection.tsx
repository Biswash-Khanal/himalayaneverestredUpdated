"use client";

import HotelLogoRound from "@/components/HotelLogoRound";
import SectionDividerLine from "@/components/SectionDividerLine";
import { HomePageBackgroundImages } from "@/public/assets/media";
import { InstagramIcon } from "lucide-react";

import Image from "next/image";
import Link from "next/link";

const BlankSection = () => {
	return (
		<section
			id="instagram"
			className="w-dvw flex flex-col mt-20 gap-10">
			{/* Instagram Image */}
			<div className="w-dvw h-dvh relative">
				<Image
					src={HomePageBackgroundImages[0]}
					alt="Instagram Background"
					fill
					className="object-cover object-center"
					priority
				/>
			</div>



			{/* Divider */}
			<SectionDividerLine />
		</section>
	);
};

export default BlankSection;
