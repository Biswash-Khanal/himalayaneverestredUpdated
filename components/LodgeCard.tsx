import { LodgeCardProps } from "@/public/assets/definitions";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const LodgeCard: React.FC<LodgeCardProps> = ({
	name,
	description,
	image,
	url,
}) => {
	return (
		<div className="group relative w-full sm:w-1/2 h-[95dvh] overflow-hidden shadow-lg select-none">
			{/* Image */}
			<Image
				src={image}
				alt={name}
				fill
				className=" transition-all duration-700 group-hover:scale-105"
				sizes="100dvw"
			/>

			{/* Overlay */}
			<div
				className="
          absolute inset-0 
          bg-black/40 
          transition-all duration-500 
          group-hover:bg-black/10
        "></div>

			{/* Content Layer */}
			<div className="absolute inset-0 flex flex-col justify-around py-16 text-white pointer-events-none">
				{/* TOP — At Our */}
				<div className="text-center">
					<p className="text-sm md:text-base font-bold">At Our</p>
				</div>

				{/* CENTER — Name + Description together */}
				<div className="flex flex-col items-center justify-center px-6 text-center gap-4">
					<h4 className="text-3xl md:text-4xl font-bold tracking-widest">
						{name}
						<span>
							{" "}
							<br />
							Lodge
						</span>
					</h4>
					<p className="text-xs md:text-sm max-w-lg font-light min-h-20">
						{description}
					</p>
				</div>

				{/* BOTTOM — Button */}
				<div className="flex justify-center pointer-events-auto">
					<Link href={url}>
						<button
							className="
              border-2 border-white text-white 
              px-6 py-1 text-sm tracking-[4]
              hover:bg-white/20 transition-all
            cursor-pointer">
							View
						</button>
					</Link>
				</div>
			</div>
		</div>
	);
};

export default LodgeCard;
