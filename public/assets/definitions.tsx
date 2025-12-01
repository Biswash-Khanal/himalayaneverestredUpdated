//types, interfaces and enums used across the project
import { LucideIcon } from "lucide-react"; // assuming you're using lucide-react icons

import { StaticImageData } from "next/image";

export interface LodgeCardProps {
	name: string;
	description: string;
	image: string | StaticImageData;
	url: string;
}

export interface ExperienceSlide {
	image: StaticImageData;
	experienceName: string;
}

export interface EmblaCarouselProps {
	imageArray: ExperienceSlide[];
}

export interface DiscoverSlide {
	name: string;
	description: string;
	image: StaticImageData;
}

export interface DiscoverCarouselProps {
	imageArray: DiscoverSlide[];
}

export interface WellnessItem {
	icon: LucideIcon;
	name: string;
}

export interface DiscoverItem {
	name: string;
	description: string;
	image: StaticImageData; // from next/image import
}

export interface LodgesDataType {
	name: string;
	slug: string;
	heroImages: StaticImageData[];
	description: string;
	wellness: WellnessItem[];
	discover: DiscoverItem[];
}

export interface ContactInfoItem {
	name: string;
	icon: LucideIcon;
	text: string;
}
