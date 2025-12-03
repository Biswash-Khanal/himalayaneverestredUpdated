import ExperiencesSection from "@/sections/HomePage/ExperiencesSection";
import GallerySection from "@/sections/HomePage/GallerySection";
import HeroSection from "@/sections/HomePage/HeroSection";
import OurLodgesSection from "@/sections/HomePage/OurLodgesSection";
import AnimatedPage from "@/utils/animations/AnimatedPage";
import AnimatedSection from "@/utils/animations/AnimatedSection";
import BlankSection from "@/sections/HomePage/BlankSection";

const HomePage = () => {
	return (
		<AnimatedPage duration={0.8}>
			<HeroSection />

			<AnimatedSection>
				<OurLodgesSection />
			</AnimatedSection>

			<AnimatedSection>
				<ExperiencesSection />
			</AnimatedSection>

			<AnimatedSection>
				<BlankSection />
			</AnimatedSection>

			<AnimatedSection>
				<GallerySection />
			</AnimatedSection>
		</AnimatedPage>
	);
};

export default HomePage;
