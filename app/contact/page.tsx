import { contactInfo } from "@/public/assets/data";
import { ContactPageImages } from "@/public/assets/media";
import ContactSection from "@/sections/ContactPage/ContactSection";

import HeroSection from "@/sections/ContactPage/HeroSection";

const ContactPage = () => {
	return (
		<>
			<HeroSection ContactPageImages={ContactPageImages} />
			<ContactSection contactInfo={contactInfo} />
			
		</>
	);
};

export default ContactPage;
