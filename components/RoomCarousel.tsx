"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { CircleArrowLeft, CircleArrowRight } from "lucide-react";
import { Room } from "@/public/assets/definitions";

interface RoomCarouselProps {
	roomItem: Room;
}

const RoomCarousal = ({ roomItem }: RoomCarouselProps) => {
	const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

	// Memoized scroll callbacks to avoid recreating functions on every render
	const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
	const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

	return (
		<div className="embla overflow-hidden relative">
			<div className="embla__viewport" ref={emblaRef}>
				<div className="embla__container flex">
					{roomItem.images.map((slide, index) => (
						<div
							key={index}
							className="embla__slide grow-0 shrink-0 basis-full h-[90dvh]"
						>
							<Image
								src={slide}
								alt={`${roomItem.name} image ${index + 1}`}
								sizes="100vw"
								className="w-full h-full object-cover"
								priority={index === 0} // prioritize first image for faster initial render
							/>
						</div>
					))}
				</div>
			</div>

			{/* Navigation buttons */}
			<button
				className="embla__prev absolute top-[75%] left-[1%] lg:left-[5%] cursor-pointer active:opacity-0 transition-opacity duration-500"
				onClick={scrollPrev}
				aria-label="Previous slide"
			>
				<CircleArrowLeft className="stroke-2 md:stroke-1 text-theme/70 hover:text-theme w-10 h-10 lg:w-20 lg:h-20" />
			</button>
			<button
				className="embla__next absolute top-[75%] right-[1%] lg:right-[5%] cursor-pointer active:opacity-0 transition-opacity duration-500"
				onClick={scrollNext}
				aria-label="Next slide"
			>
				<CircleArrowRight className="stroke-2 md:stroke-1 text-theme/70 hover:text-theme w-10 h-10 lg:w-20 lg:h-20" />
			</button>
		</div>
	);
};

export default RoomCarousal;
