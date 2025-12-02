import React from "react";

const SectionDividerLine = () => {
	return (
		<div className="w-full flex flex-col items-center">
			{/* Thick centered line */}
			<hr className="border-t-6 md:border-t-8 w-[75%] border-theme rounded-2xl" />

			{/* Thin full-width line directly below */}
			<hr className="border-t-2 w-full  border-theme" />
		</div>
	);
};

export default SectionDividerLine;
