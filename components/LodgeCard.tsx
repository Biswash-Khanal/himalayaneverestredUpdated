import { Lodge } from "@/public/assets/definitions";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const LodgeCard = ({ lodge }: { lodge: Lodge }) => {
	return (
		<div className="group relative w-full sm:w-1/2 h-[95svh] overflow-hidden shadow-lg select-none">
			{/* Image */}
			<Image
				src={lodge.baseImage}
				alt={`image of ${lodge.name} lodge`}
				fill
				className=" transition-all duration-700 group-hover:scale-105"
				sizes="(max-width: 768px) 100vw, 50vw"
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
			<div className="absolute inset-0 flex flex-col justify-center gap-10 py-16 text-white pointer-events-none">
				{/* TOP — At Our */}
				<div className="text-center">
					<p className="text-sm md:text-base font-bold">At Our</p>
				</div>

				{/* CENTER — Name + Description together */}
				<div className="flex flex-col items-center justify-center px-6 text-center gap-4">
					<h4 className="text-3xl md:text-4xl font-semibold tracking-widest">
						{lodge.name}
						<span>
							{" "}
							<br />
							Lodge
						</span>
					</h4>
					<p className="text-xs md:text-sm max-w-lg font-light min-h-20">
						{lodge.description}
					</p>
				</div>

				{/* BOTTOM — Button */}
				<div className="flex justify-center pointer-events-auto">
					<Link href={lodge.url}>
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
