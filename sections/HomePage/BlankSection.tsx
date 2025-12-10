"use client"
// import SectionDividerLine from "@/components/SectionDividerLine";
import { HomePageBackgroundImages } from "@/public/assets/media";
import { ElfsightWidget } from "next-elfsight-widget";

import Image from "next/image";

const BlankSection = () => {
	return (
		<section
			id="instagram"
			className="w-dvw flex flex-col mt-20">

			{/* Instagram Background + Widget Overlay */}
			<div className="w-dvw h-svh relative">
				{/* Background Image */}
				<Image
					src={HomePageBackgroundImages[0]}
					alt="Instagram Background"
					fill
					sizes="(max-width:768px) 100svh, 100dvw"
					className="object-cover object-center brightness-90"
					priority
				/>

				{/* Widget Positioned in Front */}
				<div className="absolute inset-0 z-20 flex items-center justify-center">
					<ElfsightWidget widgetId="2e1ebe7d-7755-4168-b13c-aff727c3df81" />
				</div>
			</div>

			{/* Divider */}
			{/* <SectionDividerLine /> */}
		</section>
	);
};

export default BlankSection;
