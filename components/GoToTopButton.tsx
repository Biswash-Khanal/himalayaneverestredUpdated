"use client";
import { useState, useEffect } from "react";
import { ArrowUpIcon } from "lucide-react"; // or any icon

const GoToTopButton = () => {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const handleScroll = () => setVisible(window.scrollY > 1000);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	if (!visible) return null;

	return (
		<button
			onClick={scrollToTop}
			className="cursor-pointer animate-bounce fixed bottom-20 right-2 bg-theme/20 text-background p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
			aria-label="Go to top">
			<ArrowUpIcon className="w-6 h-6" />
		</button>
	);
};

export default GoToTopButton;
