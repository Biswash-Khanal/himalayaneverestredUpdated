import { Images } from "./media";

export const navLinks = [
	{
		name: "Home",
		url: "#home",
	},
	{
		name: "Tyangboche Lodge",
		subtitles: ["Services", "Discover", "Wellness"],
		url: "#tyangboche-link",
	},
	{
		name: "Phakding Lodge",
		subtitles: ["Services", "Discover", "Wellness"],
		url: "#tyangboche-link",
	},
	{
		name: "Contact",
		url: "#contact",
	},
];


export const Lodges = [
  {
    id: "tyangboche",
    name: "Tyangboche",
    description: `Situated beside the iconic Tyangboche Monastery,
      our retreat blends luxury, culture, and adventure.
      The perfect haven before or after your Himalayan journey.`,
    image: Images.TyangbocheBase,
  },
  {
    id: "phakding",
    name: "Phakding",
    description: `Set amid the quiet beauty of Phakding village,
      our lodge offers refined comfort and a touch of tradition,
      creating the perfect place to pause and rejuvenate along your Himalayan adventure.`,
    image: Images.PhakdingBase,
  },

];