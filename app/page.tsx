import ExperiencesSection from "@/sections/HomePage/ExperiencesSection";
import GallerySection from "@/sections/HomePage/GallerySection";
import HeroSection from "@/sections/HomePage/HeroSection";
import InstagramSection from "@/sections/HomePage/InstagramSection";
import OurLodgesSection from "@/sections/HomePage/OurLodgesSection";
import ScrollToTop from "@/utils/ScrollToTop";

const HomePage = () => {
	return (
		<>
			{/* <ScrollToTop /> */}

			<HeroSection />

			<OurLodgesSection />

			<ExperiencesSection />

			<InstagramSection />

			<GallerySection />
		</>
	);
};

export default HomePage;
