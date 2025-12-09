import { PhakdingDiscover } from "./discover";
import { PhakdingExperiences } from "./experiences";
import { PhakdingImages } from "./images";
import { phakdingMetadata } from "./metadata";
import { PhakdingRooms } from "./rooms";
import { PhakdingWellness } from "./wellness";

export const PhakdingLodge = {
	name: "Phakding",
	slug: "phakding",
	url: "/lodges/phakding",
	baseImage: PhakdingImages.baseImage,
	heroImages: PhakdingImages.hero,
	description: `
    Set amid the beauty of Phakding Village, our lodge 
	offers refined confort and a touch of tradition, 
	creating the perfect place to pause and rejuvenate 
	your Himalayan adventure
  `,
	wellness: PhakdingWellness,
	discover: PhakdingDiscover,
	experiences: PhakdingExperiences,
	rooms: PhakdingRooms,
	metadata:phakdingMetadata,
};
