import { contactInfo } from "@/public/assets/contact";
import { ContactPageImages } from "@/public/assets/media";
import ContactSection from "@/sections/ContactPage/ContactSection";

import HeroSection from "@/sections/ContactPage/HeroSection";
import AnimatedPage from "@/utils/animations/AnimatedPage";
import AnimatedSection from "@/utils/animations/AnimatedSection";

const ContactPage = () => {
	return (
		<AnimatedPage duration={0.8} >
			<AnimatedSection>
				<HeroSection ContactPageImages={ContactPageImages} />
			</AnimatedSection>
			<AnimatedSection>
				<ContactSection contactInfo={contactInfo} />
			</AnimatedSection>
		</AnimatedPage>
	);
};

export default ContactPage;
