"use client";
import useEmblaCarousel from "embla-carousel-react";

import { useCallback } from "react";
import { CircleArrowLeft, CircleArrowRight } from "lucide-react";
import { DiscoverItem } from "@/public/assets/definitions";
import CarouselCardDiscover from "./CarouselCardDiscover";

const DiscoverCarousel = ({ imageArray }: { imageArray: DiscoverItem[] }) => {
	const [emblaRef, emblaApi] = useEmblaCarousel(
		{ loop: true, align: "center", duration:10 },
		[]
	);
	const scrollPrev = useCallback(() => {
		if (emblaApi) emblaApi.scrollPrev();
	}, [emblaApi]);
	const scrollNext = useCallback(() => {
		if (emblaApi) emblaApi.scrollNext();
	}, [emblaApi]);

	return (
		<div className="embla overflow-hidden relative">
			<div
				className="embla__viewport "
				ref={emblaRef}>
				<div className="embla__container flex ">
					{imageArray.map((slide, index) => (
						<div
							key={index}
							className="embla__slide grow-0 shrink-0 basis-full  md:basis-[99%]  h-[90svh] ">
							<CarouselCardDiscover
								image={slide.image}
								name={slide.name}
								description={slide.description}
							/>
						</div>
					))}
				</div>
			</div>
			<button
				className="embla__prev absolute top-[75%]  left-[1%] lg:left-[5%]  cursor-pointer active:opacity-0 transition-opacity duration-500"
				onClick={scrollPrev}>
				<CircleArrowLeft className="stroke-2 md:stroke-1 text-theme/70 hover:text-theme w-10 h-10 lg:w-20 lg:h-20 " />
			</button>
			<button
				className="embla__next absolute top-[75%]  right-[1%] lg:right-[5%] cursor-pointer active:opacity-0 transition-opacity duration-500"
				onClick={scrollNext}>
				<CircleArrowRight className="stroke-2 md:stroke-1 text-theme/70 hover:text-theme w-10 h-10 lg:w-20 lg:h-20" />
			</button>
		</div>
	);
};

export default DiscoverCarousel;
