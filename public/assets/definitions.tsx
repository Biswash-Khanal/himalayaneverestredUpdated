import { LucideIcon } from "lucide-react";
import { StaticImageData } from "next/image";

// Each wellness feature of a lodge
export interface WellnessFeature {
	icon: LucideIcon;
	name: string;
}

// Each discoverable point/attraction in a lodge
export interface DiscoverItem {
	name: string;
	description: string;
	image: StaticImageData; // or StaticImageData if using Next.js Image import type
}

// Each experience offered by a lodge
export interface Experience {
	name: string;
	image: StaticImageData; // or StaticImageData
}

// Lodges data structure
export interface Lodge {
	name: string;
	slug: string;
	url: string;
	baseImage: StaticImageData; // or StaticImageData
	heroImages: StaticImageData[]; // or StaticImageData[]
	description: string;
	wellness: WellnessFeature[];
	discover: DiscoverItem[];
	experiences: Experience[];
}

// Nav link structure
export interface NavLink {
	name: string;
	url: string;
	subtitles?: string[];
}

// Contact info structure
export interface ContactInfoItem {
	name: string;
	icon: LucideIcon;
	text: string;
}
