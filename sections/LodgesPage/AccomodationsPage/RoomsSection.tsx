import RoomCarousal from "@/components/RoomCarousel";
import { Lodge } from "@/public/assets/definitions";
import React from "react";

const RoomsSection = ({ lodge }: { lodge: Lodge }) => {
	return (
		<section
			id="accomodations-rooms"
			className="w-full flex flex-col scroll-mt-20">
			{lodge.rooms.map((roomitem, index) => (
				<div key={index}>
                <RoomCarousal roomItem={roomitem} />
                </div>
			))}
            <hr className="mb-10 border-theme border-t-2 w-[90dvw] mx-auto" />
		</section>
	);
};

export default RoomsSection;
