import Image from "next/image";

const CarouselCardRoom = ({ image }: { image: string }) => {
	return (
		<div className="group relative w-full h-full select-none overflow-hidden mx-auto">
			<div className="w-full h-[100%] relative">
				<Image
					src={image}
					alt="Room Image"
					sizes="100dvw"
					fill
					priority
					className="object-cover object-center"
				/>
			</div>

			{/* WHITE SPACE */}
			{/* <div className="w-full h-[10%] bg-background"></div> */}
		</div>
	);
};

export default CarouselCardRoom;
