"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { CircleArrowLeft, CircleArrowRight } from "lucide-react";
import Link from "next/link";

import { Room } from "@/public/assets/definitions";
import CarouselCardRoom from "./CarouselCardRoom";
import SectionDividerLine from "./SectionDividerLine";

interface RoomCarouselProps {
  roomItem: Room;
}

const RoomCarousal = ({ roomItem }: RoomCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className="embla overflow-hidden relative">
      <div className="relative z-10">
        <SectionDividerLine />
      </div>

      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container flex">
          {roomItem.images.map((slide, index) => (
            <div
              key={index}
              className="embla__slide grow-0 shrink-0 basis-full h-[90dvh]"
            >
              <CarouselCardRoom image={slide} />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        className="embla__prev absolute z-30 top-[25%] left-[1%] lg:left-[5%] cursor-pointer active:opacity-0 transition-opacity duration-500"
        onClick={scrollPrev}
        aria-label="Previous slide"
      >
        <CircleArrowLeft className="stroke-2 md:stroke-1 text-background/70 hover:text-background w-10 h-10 lg:w-20 lg:h-20" />
      </button>

      <button
        className="embla__next absolute z-30 top-[25%] right-[1%] lg:right-[5%] cursor-pointer active:opacity-0 transition-opacity duration-500"
        onClick={scrollNext}
        aria-label="Next slide"
      >
        <CircleArrowRight className="stroke-2 md:stroke-1 text-background/70 hover:text-background w-10 h-10 lg:w-20 lg:h-20" />
      </button>

      {/* Bottom White Gradient Overlay */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-full h-full bg-linear-to-t from-white via-white/99 via-25% to-transparent to-60%" />

      {/* Info Panel */}
      <div className="absolute inset-0 z-20 pointer-events-auto flex flex-col justify-end items-center py-15">
        {/* Enquire Button */}
        <div className="mb-4">
          <Link href="mailto:">
            <button className="px-4 py-2 bg-theme text-white rounded cursor-pointer hover:bg-theme/70 transition duration-500">
              Enquire
            </button>
          </Link>
        </div>

        <div className="rounded-lg w-full md:max-w-4xl lg:max-w-5xl text-center">
          <h3 className="underline underline-offset-8 pb-5">
            {roomItem.name} Rooms
          </h3>
          <p className="mb-4">{roomItem.description}</p>

          <div className="flex justify-between divide-x divide-theme">
            {/* Bedding */}
            <div className="flex-1 px-4 text-center flex flex-col space-y-1">
              <p className="room-carousal-card-info-header mb-2">Bedding</p>
              {roomItem.information.bedding.map((item, idx) => (
                <p key={idx} className="room-carousal-card-info-points">
                  {item}
                </p>
              ))}
            </div>

            {/* Amenities */}
            <div className="flex-1 px-4 text-center flex flex-col space-y-1">
              <p className="room-carousal-card-info-header mb-2">Amenities</p>
              {roomItem.information.amenities.map((item, idx) => (
                <p key={idx} className="room-carousal-card-info-points">
                  {item}
                </p>
              ))}
            </div>

            {/* Wellness */}
            <div className="flex-1 px-4 text-center flex flex-col space-y-1">
              <p className="room-carousal-card-info-header mb-2">Wellness</p>
              {roomItem.information.wellness.map((item, idx) => (
                <p key={idx} className="room-carousal-card-info-points">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomCarousal;
