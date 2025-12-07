import SectionDividerLine from "@/components/SectionDividerLine";
import { HomePageBackgroundImages } from "@/public/assets/media";

import Image from "next/image";

const BlankSection = () => {
	return (
		<section
			id="instagram"
			className="w-dvw flex flex-col mt-20 gap-10">
			{/* Instagram Image */}
			<div className="w-dvw h-svh relative">
				<Image
					src={HomePageBackgroundImages[0]}
					alt="Instagram Background"
					fill
					sizes="()"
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
