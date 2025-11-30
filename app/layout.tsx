import type { Metadata } from "next";
import { ReactLenis } from "@/utils/lenis";

import "./globals.css";

import localFont from "next/font/local";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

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
		<html lang="en">
			<ReactLenis root>
				<body
					className={`${tanTwinkle.variable} ${Montserrat.variable} antialiased`}>
					<NavBar />
					{children}
					<Footer />
				</body>
			</ReactLenis>
		</html>
	);
}
