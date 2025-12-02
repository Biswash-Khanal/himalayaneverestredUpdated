import Image, { StaticImageData } from "next/image";

const CarouselCardRoom = ({ image }: { image: StaticImageData }) => {
	return (
		<div className="group relative w-full h-full select-none overflow-hidden">
			<div className="w-full h-[80%] relative">
				<Image
					src={image}
					alt="Room Image"
					sizes="100dvw"
					fill
					className="object-cover object-center"
				/>
			</div>

			{/* WHITE SPACE */}
			<div className="w-full h-[20%] bg-background"></div>
		</div>
	);
};

export default CarouselCardRoom;
