import { TyangbocheDiscover } from "./discover";
import { TyangbocheExperiences } from "./experiences";
import { TyangbocheImages } from "./images";
import { tyangbocheMetadata } from "./metadata";
import { TyangbocheRooms } from "./rooms";
import { TyangbocheWellness } from "./wellness";

export const TyangbocheLodge = {
	name: "Tyangboche",
	slug: "tyangboche",
	url: "/lodges/tyangboche",
	baseImage: TyangbocheImages.baseImage,
	heroImages: TyangbocheImages.hero,
	description: `
    Situated beside the iconic Tyangboche Monastery,
    our retreat blends luxury, culture, and adventure.
    The perfect haven before or after your Himalayan journey.
  `,
	wellness: TyangbocheWellness,
	discover: TyangbocheDiscover,
	experiences: TyangbocheExperiences,
	rooms: TyangbocheRooms,
	metadata:tyangbocheMetadata,
};
