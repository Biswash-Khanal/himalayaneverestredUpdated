import { DiscoverItem} from "@/public/assets/definitions";
import Image from "next/image";

const CarouselCardDiscover = ({ image, name, description }: DiscoverItem) => {
  return (
    <div className="group relative w-full h-full select-none overflow-hidden">
      {/* IMAGE */}
      <Image
        src={image}
        alt={`Photo showing ${name}`}
        fill
        priority
        sizes="100dvw"
        className="object-cover brightness-110 object-center transition-transform duration-500 group-hover:scale-110"
      />

      {/* CONSTANT GRADIENT OVERLAY */}
      <div
        className="
          absolute inset-0 pointer-events-none
          bg-linear-to-t
          from-white from-0%
          via-white/40 via-30%
          to-transparent to-50%
          md:to-50%
          lg:to-50%
        "
      />

      {/* TEXT CONTAINER */}
      <div
        className="
          absolute bottom-5 left-1/2 -translate-x-1/2
          text-center
          px-4 py-6
          w-[95vw] md:w-[85vw] lg:w-[70vw] xl:w-[60vw]
        "
      >
        <p className="text-theme text-shadow-2xs underline underline-offset-8 font-semibold text-2xl md:text-3xl lg:text-4xl whitespace-pre-line mb-4">
          {name}
        </p>
        <p className="text-foreground text-shadow-2xs text-sm md:text-md lg:text-lg tracking-normal">
          {description}
        </p>
      </div>
    </div>
  );
};

export default CarouselCardDiscover;
