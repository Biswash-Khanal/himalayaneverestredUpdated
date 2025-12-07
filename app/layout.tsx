import type { Metadata } from "next";

import "./globals.css";

import localFont from "next/font/local";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/utils/ScrollToTop";
import AnimatedPage from "@/utils/animations/AnimatedPage";
import { ElfsightWidget } from "@/components/ElfsightWidget";

// Font Declarations
const tanTwinkle = localFont({
	src: "../public/fonts/TANTWINKLE.woff2",
	variable: "--font-twinkle",
});

const Montserrat = localFont({
	src: "../public/fonts/Montserrat-VariableFont_wght.woff2",
	variable: "--font-montserrat",
});

//Site MetaData
export const metadata: Metadata = {
	title: "The Himalayan",
	description: "Where Journeys becomes Experiences",
};

//Entry Point
export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			data-scroll-behavior="smooth">
			<SmoothScroll>
				<body
					className={`${tanTwinkle.variable} ${Montserrat.variable} antialiased`}>
					<AnimatedPage>
						<ElfsightWidget widgetId="61a7a701-bcc5-438c-9a48-e26cb603012e" />
						<NavBar />

						{children}
						<Footer />
					</AnimatedPage>
				</body>
			</SmoothScroll>
		</html>
	);
}
