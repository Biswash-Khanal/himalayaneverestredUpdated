"use client";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import CarouselCardExperience from "./CarouselCardExperience";

import { useCallback } from "react";
import { CircleArrowLeft, CircleArrowRight } from "lucide-react";
import { Experience } from "@/public/assets/definitions";

const EmblaCarousel = ({ imageArray }: { imageArray: Experience[] }) => {
	const [emblaRef, emblaApi] = useEmblaCarousel(
		{ loop: true, align: "start" },
		[Autoplay()]
	);
	const autoplay = emblaApi?.plugins()?.autoplay;

	const scrollPrev = useCallback(() => {
		if (emblaApi) {
			emblaApi.scrollPrev();
		}
		autoplay?.reset();
	}, [emblaApi, autoplay]);
	const scrollNext = useCallback(() => {
		if (emblaApi) {
			emblaApi.scrollNext();
		}
		autoplay?.reset();
	}, [emblaApi, autoplay]);



	const buttonClass = imageArray.length <= 4 ? "lg:hidden" : "";
	return (
		<div className="embla overflow-hidden relative">
			<div
				className="embla__viewport "
				ref={emblaRef}>
				<div className="embla__container flex ">
					{imageArray.map((slide, index) => (
						<div
							key={index}
							className="embla__slide grow-0 shrink-0 basis-full sm:basis-1/2 lg:basis-1/4  h-[70svh] w-dvw">
							<CarouselCardExperience
								image={slide.image}
								name={slide.name}
							/>
						</div>
					))}
				</div>
			</div>
			<button
				title="previous slide button"
				className={`embla__prev absolute top-1/2 -translate-y-1/2 left-1 cursor-pointer ${buttonClass}`}
				onClick={scrollPrev}>
				<CircleArrowLeft className="stroke-1 text-background/70 hover:text-background w-10 h-10" />
			</button>
			<button
				title="next slide button"
				className={`embla__next absolute top-1/2 -translate-y-1/2 right-1 cursor-pointer ${buttonClass}`}
				onClick={scrollNext}>
				<CircleArrowRight className="stroke-1 text-background/70 hover:text-background w-10 h-10" />
			</button>
		</div>
	);
};

export default EmblaCarousel;
