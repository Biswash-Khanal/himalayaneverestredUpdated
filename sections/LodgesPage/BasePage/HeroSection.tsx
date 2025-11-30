import { LodgesData } from "@/public/assets/definitions";
import React from "react";

const HeroSection = ({ lodge }: { lodge: LodgesData }) => {
	return (
		<section className="flex flex-col h-dvh mt-45  border-2">
			<div className=" h-[10dvh]  flex flex-col items-center justify-between">
				<h1 className="">
					<p className="font-normal md:text-6xl">Contact Us</p>
				</h1>
				<div className="flex flex-col items-center justify-center">
					<hr className="border-t-6 w-[30dvw] border-theme rounded-2xl " />
					<hr className="border-t-2 w-dvw border-theme " />
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
