import SectionDividerLine from "@/components/SectionDividerLine";
import SectionHeaderUnderline from "@/components/SectionHeaderUnderline";
import React from "react";

const GallerySection = () => {
	return (
		<section
			id="instagram"
			className="w-full flex flex-col mt-20 gap-10 ">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2 className="">Gallery</h2>
				<SectionHeaderUnderline />
			</div>

			<div>
				<script
					src="https://elfsightcdn.com/platform.js"
					async></script>
				<div
					className="elfsight-app-60d7232e-d0f5-4bcf-bf4e-efb66f4857dd px-10"
					data-elfsight-app-lazy></div>
			</div>

			<SectionDividerLine />
		</section>
	);
};

export default GallerySection;
