import { PhakdingDiscover } from "./discover";
import { PhakdingExperiences } from "./experiences";
import { PhakdingImages } from "./images";
import { PhakdingRooms } from "./rooms";
import { PhakdingWellness } from "./wellness";

export const PhakdingLodge = {
	name: "Phakding",
	slug: "phakding",
	url: "/lodges/phakding",
	baseImage: PhakdingImages.baseImage,
	heroImages: PhakdingImages.hero,
	description: `
    Situated beside the iconic Tyangboche Monastery,
    our retreat blends luxury, culture, and adventure.
    The perfect haven before or after your Himalayan journey.
  `,
	wellness: PhakdingWellness,
	discover: PhakdingDiscover,
	experiences: PhakdingExperiences,
	rooms: PhakdingRooms,
};
