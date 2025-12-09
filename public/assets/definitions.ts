import { LucideIcon } from "lucide-react";

export interface LodgePageProps {
	params: Promise<{ slug: string }>;
}

// Each wellness feature of a lodge
export interface WellnessFeature {
	icon: LucideIcon;
	name: string;
}

// Each discoverable point/attraction in a lodge
export interface DiscoverItem {
	name: string;
	description: string;
	image: string; // or StaticImageData if using Next.js Image import type
}

// Each experience offered by a lodge
export interface Experience {
	name: string;
	image: string; // or StaticImageData
}

export interface RoomInformation {
	bedding: string[];
	amenities: string[];
	wellness: string[];
}

export interface Room {
	id: string;
	slug: string;
	name: string;
	description: string | null;
	images: string[];
	information: RoomInformation;
}

export interface LodgeMetadata {
	title: string; // Page title for SEO
	description: string; // Meta description
	keywords: string[]; // Array of SEO keywords
	ogImage: string; // Open Graph / social share image
}

// Lodges data structure
export interface Lodge {
	name: string;
	slug: string;
	url: string;
	baseImage: string; // or StaticImageData
	heroImages: string[]; // or StaticImageData[]
	description: string;
	wellness: WellnessFeature[];
	discover: DiscoverItem[];
	experiences: Experience[];
	rooms: Room[];
	metadata: LodgeMetadata; // SEO / metadata info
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
	link?: string;
}
