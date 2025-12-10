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
  Nestled in Phakding Village, our lodge combines refined comfort 
  with traditional charm, offering a serene retreat to rest, 
  recharge, and savor the Himalayan journey.
`,

	wellness: PhakdingWellness,
	discover: PhakdingDiscover,
	experiences: PhakdingExperiences,
	rooms: PhakdingRooms,
	metadata: phakdingMetadata,
};
