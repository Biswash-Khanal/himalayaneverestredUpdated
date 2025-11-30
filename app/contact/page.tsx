import { contactInfo } from "@/public/assets/data";
import { ContactPageImages } from "@/public/assets/media";
import ContactSection from "@/sections/ContactPage/ContactSection";

import HeroSection from "@/sections/ContactPage/HeroSection";
import ScrollToTop from "@/utils/ScrollToTop";

const ContactPage = () => {
	return (
		<>
			<ScrollToTop />
			<HeroSection ContactPageImages={ContactPageImages} />
			<ContactSection contactInfo={contactInfo} />
		</>
	);
};

export default ContactPage;
