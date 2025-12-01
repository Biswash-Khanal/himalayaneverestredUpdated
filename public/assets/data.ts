import {
	BathIcon,
	ClockCheck,
	Layers2Icon,
	LibraryBigIcon,
	MailIcon,
	MapPin,
	MountainSnowIcon,
	PhoneCall,
	SofaIcon,
	ToiletIcon,
	Waves,
	WineIcon,
} from "lucide-react";
import {
	LodgesBaseImages,
	PhakdingHeroImages,
	TyangbocheDiscoverImages,
	TyangbocheHeroImages,
} from "./media";
import { PhakdingDiscoverImages } from "./media";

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
		url: "/lodges/tyangboche",
		description: `Situated beside the iconic Tyangboche Monastery,
      our retreat blends luxury, culture, and adventure.
      The perfect haven before or after your Himalayan journey.`,
		image: LodgesBaseImages.PhakdingLodgeBaseImage,
	},
	{
		id: "phakding",
		name: "Phakding",
		url: "/lodges/phakding",
		description: `Set amid the quiet beauty of Phakding village,
      our lodge offers refined comfort and a touch of tradition,
      creating the perfect place to pause and rejuvenate along your Himalayan adventure.`,
		image: LodgesBaseImages.TyangbocheLodgeBaseImage,
	},
];

export const contactInfo = [
	{
		name: "mail",
		icon: MailIcon,
		text: "Email: info@himalayaneverest.com",
	},
	{
		name: "phone",
		icon: PhoneCall,
		text: "Phone/WhatsApp: +977-9768908355",
	},
	{
		name: "location",
		icon: MapPin,
		text: "Location: Astrek Complex Thamel, Kathmandu, Nepal",
	},
	{
		name: "time",
		icon: ClockCheck,
		text: "Time: 2 PM Check in\n12 Noon Check out time",
	},
];

export const LodgesData = [
	{
		name: "Tyangboche",
		slug: "tyangboche",
		heroImages: TyangbocheHeroImages,
		description: `Situated beside the iconic Tyangboche Monastery,
			 our retreat blends luxury, culture, and adventure.
			  The perfect haven before or after your Himalayan journey.`,
		wellness: [
			{ icon: SofaIcon, name: "23 Luxurious \nRooms" },
			{ icon: ToiletIcon, name: "Ensuite \nBathrooms" },
			{ icon: Waves, name: "UnderFloor \nHeating" },
			{ icon: WineIcon, name: "Dining and Lounge \nwith Fireplace" },
			{ icon: BathIcon, name: "Heated Onsen \nand Spa" },
			{ icon: MountainSnowIcon, name: "Everest View \nSuites" },
			{ icon: Layers2Icon, name: "Double Glazed \nInsulated Rooms" },
			{ icon: LibraryBigIcon, name: "Library \nwith Fireplace" },
		],

		discover: [
			{
				name: "Tyangboche Monastery",
				description: `Tyangboche Monastery is one of the most sacred and picturesque monasteries in Nepal. Surrounded by panoramic views of Everest, Ama Dablam, and other Himalayan peaks, it offers travelers a serene spiritual retreat along their journey. Known for its rich Sherpa Buddhist culture and the annual Mani Rimdu festival, Tyangboche is both a cultural and spiritual highlight of the Khumbu region.`,
				image: TyangbocheDiscoverImages.TyangbocheDiscoverImage1,
			},
			{
				name: "Tyangboche Monastery",
				description: `Tyangboche Monastery is one of the most sacred and picturesque monasteries in Nepal. Surrounded by panoramic views of Everest, Ama Dablam, and other Himalayan peaks, it offers travelers a serene spiritual retreat along their journey. Known for its rich Sherpa Buddhist culture and the annual Mani Rimdu festival, Tyangboche is both a cultural and spiritual highlight of the Khumbu region.`,
				image: TyangbocheDiscoverImages.TyangbocheDiscoverImage2,
			},
			{
				name: "Tyangboche Monastery",
				description: `Tyangboche Monastery is one of the most sacred and picturesque monasteries in Nepal. Surrounded by panoramic views of Everest, Ama Dablam, and other Himalayan peaks, it offers travelers a serene spiritual retreat along their journey. Known for its rich Sherpa Buddhist culture and the annual Mani Rimdu festival, Tyangboche is both a cultural and spiritual highlight of the Khumbu region.`,
				image: TyangbocheDiscoverImages.TyangbocheDiscoverImage3,
			},
		],
	},
	{
		name: "Phakding",
		slug: "phakding",
		description: `Set amid the quiet beauty of Phakding village,
      our lodge offers refined comfort and a touch of tradition,
      creating the perfect place to pause and rejuvenate along your Himalayan adventure.`,
		heroImages: PhakdingHeroImages,
		wellness: [
			{ icon: SofaIcon, name: "23 Luxurious \nRooms" },
			{ icon: ToiletIcon, name: "Ensuite \nBathrooms" },
			{ icon: Waves, name: "UnderFloor \nHeating" },
			{ icon: WineIcon, name: "Dining and Lounge \nwith Fireplace" },
			{ icon: BathIcon, name: "Heated Onsen \nand Spa" },
			{ icon: MountainSnowIcon, name: "Everest View \nSuites" },
			{ icon: Layers2Icon, name: "Double Glazed \nInsulated Rooms" },
			{ icon: LibraryBigIcon, name: "Library \nwith Fireplace" },
		],

		discover: [
			{
				name: "Phakding Monastery",
				description: `Phakding Monastery is one of the most sacred and picturesque monasteries in Nepal. Surrounded by panoramic views of Everest, Ama Dablam, and other Himalayan peaks, it offers travelers a serene spiritual retreat along their journey. Known for its rich Sherpa Buddhist culture and the annual Mani Rimdu festival, Phakding is both a cultural and spiritual highlight of the Khumbu region.`,
				image: PhakdingDiscoverImages.PhakdingDiscoverImage1,
			},
			{
				name: "Phakding Monastery",
				description: `Phakding Monastery is one of the most sacred and picturesque monasteries in Nepal. Surrounded by panoramic views of Everest, Ama Dablam, and other Himalayan peaks, it offers travelers a serene spiritual retreat along their journey. Known for its rich Sherpa Buddhist culture and the annual Mani Rimdu festival, Phakding is both a cultural and spiritual highlight of the Khumbu region.`,
				image: PhakdingDiscoverImages.PhakdingDiscoverImage2,
			},
			{
				name: "Phakding Monastery",
				description: `Phakding Monastery is one of the most sacred and picturesque monasteries in Nepal. Surrounded by panoramic views of Everest, Ama Dablam, and other Himalayan peaks, it offers travelers a serene spiritual retreat along their journey. Known for its rich Sherpa Buddhist culture and the annual Mani Rimdu festival, Phakding is both a cultural and spiritual highlight of the Khumbu region.`,
				image: PhakdingDiscoverImages.PhakdingDiscoverImage3,
			},
		],
	},
];
