import { contactInfo } from "@/public/assets/contact";
import { ContactPageImages } from "@/public/assets/media";
import ContactSection from "@/sections/ContactPage/ContactSection";

import HeroSection from "@/sections/ContactPage/HeroSection";
import AnimatedPage from "@/utils/animations/AnimatedPage";

const ContactPage = () => {
	return (
		<AnimatedPage duration={0.8}>
			<HeroSection ContactPageImages={ContactPageImages} />
			<ContactSection contactInfo={contactInfo} />
		</AnimatedPage>
	);
};

export default ContactPage;
