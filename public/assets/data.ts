// ICONS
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

// MEDIA
import {
	LodgesBaseImages,
	PhakdingExperiencesImages,
	PhakdingHeroImages,
	PhakdingDiscoverImages,
	TyangbocheHeroImages,
	TyangbocheDiscoverImages,
	TyangbocheExperiencesImages,
} from "./media";

// NAV LINKS
export const navLinks = [
	{ name: "Home", url: "#home" },
	{
		name: "Tyangboche Lodge",
		subtitles: ["Services", "Discover", "Wellness"],
		url: "#tyangboche-link",
	},
	{
		name: "Phakding Lodge",
		subtitles: ["Services", "Discover", "Wellness"],
		url: "#phakding-link",
	},
	{ name: "Contact", url: "#contact" },
];

// CONTACT INFO
export const contactInfo = [
	{ name: "mail", icon: MailIcon, text: "Email: info@himalayaneverest.com" },
	{ name: "phone", icon: PhoneCall, text: "Phone/WhatsApp: +977-9768908355" },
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

// LODGES DATA
export const LodgesData = [
	{
		name: "Tyangboche",
		slug: "tyangboche",
		url: "/lodges/tyangboche",
		baseImage: LodgesBaseImages.TyangbocheLodgeBaseImage,
		heroImages: TyangbocheHeroImages,
		description: `
      Situated beside the iconic Tyangboche Monastery,
      our retreat blends luxury, culture, and adventure.
      The perfect haven before or after your Himalayan journey.
    `,
		wellness: [
			{ icon: SofaIcon, name: "23 Luxurious \nRooms" },
			{ icon: ToiletIcon, name: "Ensuite \nBathrooms" },
			{ icon: Waves, name: "UnderFloor \nHeating" },
			{ icon: WineIcon, name: "Dining & Lounge \nwith Fireplace" },
			{ icon: BathIcon, name: "Heated Onsen \nand Spa" },
			{ icon: MountainSnowIcon, name: "Everest View \nSuites" },
			{ icon: Layers2Icon, name: "Double Glazed \nInsulated Rooms" },
			{ icon: LibraryBigIcon, name: "Library \nwith Fireplace" },
		],
		discover: [
			{
				name: "Tyangboche Monastery",
				description: `
          Tyangboche Monastery is one of the most sacred and picturesque monasteries in Nepal.
          Surrounded by panoramic views of Everest, Ama Dablam, and other Himalayan peaks,
          it offers travelers a serene spiritual retreat along their journey.
          Known for its rich Sherpa Buddhist culture and the annual Mani Rimdu festival,
          Tyangboche is both a cultural and spiritual highlight of the Khumbu region.
        `,
				image: TyangbocheDiscoverImages.TyangbocheDiscoverImage1,
			},
			{
				name: "Everest Viewpoint",
				description: `
          A breathtaking vantage point offering panoramic views of Mount Everest and surrounding peaks.
          Perfect for sunrise photography and quiet contemplation.
        `,
				image: TyangbocheDiscoverImages.TyangbocheDiscoverImage2,
			},
			{
				name: "Sherpa Cultural Tour",
				description: `
          Immerse yourself in Sherpa traditions and lifestyle with guided cultural tours,
          exploring local villages, monasteries, and handicraft workshops.
        `,
				image: TyangbocheDiscoverImages.TyangbocheDiscoverImage3,
			},
		],
		experiences: [
			{
				name: "Guided Hiking",
				image: TyangbocheExperiencesImages.TyangbocheExperienceImage1,
			},
			{
				name: "Mountain Photography",
				image: TyangbocheExperiencesImages.TyangbocheExperienceImage2,
			},
			{
				name: "Cultural Workshops",
				image: TyangbocheExperiencesImages.TyangbocheExperienceImage3,
			},
			{
				name: "Wellness & Spa",
				image: TyangbocheExperiencesImages.TyangbocheExperienceImage4,
			},
			{
				name: "Local Cuisine Tasting",
				image: TyangbocheExperiencesImages.TyangbocheExperienceImage5,
			},
			{
				name: "Evening Bonfire",
				image: TyangbocheExperiencesImages.TyangbocheExperienceImage6,
			},
		],
	},
	{
		name: "Phakding",
		slug: "phakding",
		url: "/lodges/phakding",
		baseImage: LodgesBaseImages.PhakdingLodgeBaseImage,
		heroImages: PhakdingHeroImages,
		description: `
      Set amid the quiet beauty of Phakding village,
      our lodge offers refined comfort and a touch of tradition,
      creating the perfect place to pause and rejuvenate along your Himalayan adventure.
    `,
		wellness: [
			{ icon: SofaIcon, name: "23 Luxurious \nRooms" },
			{ icon: ToiletIcon, name: "Ensuite \nBathrooms" },
			{ icon: Waves, name: "UnderFloor \nHeating" },
			{ icon: WineIcon, name: "Dining & Lounge \nwith Fireplace" },
			{ icon: BathIcon, name: "Heated Onsen \nand Spa" },
			{ icon: MountainSnowIcon, name: "Everest View \nSuites" },
			{ icon: Layers2Icon, name: "Double Glazed \nInsulated Rooms" },
			{ icon: LibraryBigIcon, name: "Library \nwith Fireplace" },
		],
		discover: [
			{
				name: "Phakding Monastery",
				description: `
          Phakding Monastery is one of the most sacred and picturesque monasteries in Nepal.
          Surrounded by panoramic views of Everest, Ama Dablam, and other Himalayan peaks,
          it offers travelers a serene spiritual retreat along their journey.
        `,
				image: PhakdingDiscoverImages.PhakdingDiscoverImage1,
			},
			{
				name: "River Trekking",
				description: `
          Follow scenic river trails through lush landscapes, experiencing local flora, fauna,
          and peaceful picnic spots along the way.
        `,
				image: PhakdingDiscoverImages.PhakdingDiscoverImage2,
			},
			{
				name: "Village Exploration",
				description: `
          Wander through traditional Sherpa villages, visit local markets,
          and engage with the community to learn about everyday life in the Khumbu region.
        `,
				image: PhakdingDiscoverImages.PhakdingDiscoverImage3,
			},
		],
		experiences: [
			{
				name: "Guided Trekking",
				image: PhakdingExperiencesImages.PhakdingExperienceImage1,
			},
			{
				name: "Bird Watching",
				image: PhakdingExperiencesImages.PhakdingExperienceImage2,
			},
			{
				name: "Local Cooking Classes",
				image: PhakdingExperiencesImages.PhakdingExperienceImage3,
			},
			{
				name: "Wellness & Spa",
				image: PhakdingExperiencesImages.PhakdingExperienceImage4,
			},
			{
				name: "Evening Cultural Show",
				image: PhakdingExperiencesImages.PhakdingExperienceImage5,
			},
			{
				name: "Mountain Photography",
				image: PhakdingExperiencesImages.PhakdingExperienceImage6,
			},
		],
	},
];
