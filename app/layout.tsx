import type { Metadata } from "next";

import "./globals.css";

import localFont from "next/font/local";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/utils/ScrollToTop";
import AnimatedPage from "@/utils/animations/AnimatedPage";
import { ElfsightWidget } from "@/components/ElfsightWidget";
import GoToTopButton from "@/components/GoToTopButton";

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
  metadataBase: new URL("https://www.himalayaneverest.com"), // <-- add this
  title: {
    default: "The Himalayan | Luxury Lodges on Everest",
    template: "%s | The Himalayan",
  },
  description:
    "Experience refined comfort at The Himalayan — luxury lodges along the Everest trail in Phakding and Tyangboche.",
  keywords: [
    "The Himalayan",
    "Luxury Lodges on Everest",
    "Luxury Lodges of Everest",
    "Phakding",
    "Tyangboche",
    "Everest Lodge",
    "Ama Dablam Lodge",
  ],
  openGraph: {
    title: "The Himalayan | Luxury Lodges on Everest",
    description:
      "Two Luxurious Lodges along the Everest trails — where journey becomes experience.",
    siteName: "The Himalayan",
    images: [
      {
        url: "/og-image.jpg", // relative path is fine now
        width: 1200,
        height: 630,
        alt: "The Himalayan Luxury Lodges",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Himalayan | Luxury Lodges on Everest",
    description:
      "Luxury lodges in Phakding and Tyangboche — refined comfort on the Everest trail.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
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
						<GoToTopButton/>
						<Footer />
					</AnimatedPage>
				</body>
			</SmoothScroll>
		</html>
	);
}
