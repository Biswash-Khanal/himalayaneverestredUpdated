import { ClockCheck, MailIcon, MapPin, PhoneCall } from "lucide-react";
import { LodgesBaseImages } from "./media";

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
		image: LodgesBaseImages.PhakdingLodgeBaseImage,
	},
	{
		id: "phakding",
		name: "Phakding",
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
		ame: "location",
		icon: MapPin,
		text: "Location: Astrek Complex Thamel, Kathmandu, Nepal",
	},
	{
		ame: "time",
		icon: ClockCheck,
		text: "Time: 2 PM Check in\n12 Noon Check out time",
	},
];
