//types, interfaces and enums used across the project

import { StaticImageData } from "next/image";

export interface LodgeCardProps {
	name: string;
	description: string;
	image: string | StaticImageData;
}

export interface ExperienceSlide {
	image: StaticImageData;
	experienceName: string;
}

export interface EmblaCarouselProps {
	imageArray: ExperienceSlide[];
}
