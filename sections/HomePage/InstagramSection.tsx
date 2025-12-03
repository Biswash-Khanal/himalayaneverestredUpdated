"use client";

import HotelLogoRound from "@/components/HotelLogoRound";
import SectionDividerLine from "@/components/SectionDividerLine";
import { HomePageBackgroundImages } from "@/public/assets/media";
import { InstagramIcon } from "lucide-react";

import Image from "next/image";
import Link from "next/link";

const InstagramSection = () => {
  return (
    <section
      id="instagram"
      className="w-dvw flex flex-col mt-20 gap-10"
    >
      {/* Instagram Image */}
      <div className="w-dvw h-dvh relative">
        <Image
          src={HomePageBackgroundImages[0]}
          alt="Instagram Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Flex row below the image */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 px-6">
        {/* Logo */}
        <HotelLogoRound width={150} height={150} />

        {/* Instagram handle */}
        <span className="text-lg lg:text-xl font-light">
          thehimalayan.luxurylodges
        </span>

        {/* Follow button */}
        <Link
          href="https://www.instagram.com/#"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="flex items-center gap-2 px-4 py-2 bg-theme rounded-md hover:bg-theme/80 transition-colors duration-300">
            <InstagramIcon className="text-background w-5 h-5 cursor-pointer" />
            <span className="text-background font-medium">Follow</span>
          </button>
        </Link>
      </div>

      {/* Divider */}
      <SectionDividerLine />
    </section>
  );
};

export default InstagramSection;
