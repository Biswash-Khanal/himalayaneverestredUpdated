"use client";

import ReactLenis, { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { ScriptProps } from "next/script";
import { useEffect } from "react";

const SmoothScroll: React.FC<ScriptProps> = ({ children }) => {
	const pathname = usePathname();

	const lenis = useLenis();

	useEffect(() => {
		const hash = window.location.hash;

		if (hash) {
			setTimeout(() => {
				const target = document.querySelector(hash);
				if (target instanceof HTMLElement && lenis) {
					// Get scroll-margin-top in pixels
					const style = getComputedStyle(target);
					const scrollMarginTop = parseInt(
						style.scrollMarginTop || "0",
						10
					);

					lenis.scrollTo(target, { offset: -scrollMarginTop });
				}
			}, 50);

			return;
		}

		// Normal page load scroll reset
		lenis?.scrollTo(0, { immediate: true });
	}, [pathname, lenis]);

	return (
		<ReactLenis
			root
			options={{ lerp: 0.05 }}>
			{children}
		</ReactLenis>
	);
};

export default SmoothScroll;
