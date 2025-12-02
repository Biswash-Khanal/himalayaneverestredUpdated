"use client";

import { navLinks } from "@/public/assets/nav";
import { useLenis } from "lenis/react";

import { LucideX, Menu, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import FullscreenMenuBg from "@/public/images/NavigationMenuBackgroundImage/1.webp"; // <-- Add your image

const NavBar = () => {
	const [isShrunk, setIsShrunk] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const lenis = useLenis();

	// Shrink navbar on scroll
	useEffect(() => {
		const handleScroll = () => setIsShrunk(window.scrollY > 20);
		handleScroll();
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	// Lock scroll when menu is open
	useEffect(() => {
		if (menuOpen) {
			lenis?.stop();
		} else {
			lenis?.start();
		}
	}, [menuOpen, lenis]);

	const shrinkNav = isShrunk || menuOpen;

	return (
		<>
			{/* NAVBAR */}
			<nav
				className={`fixed top-0 left-0 w-full z-50 grid grid-cols-3 px-5 transition-all duration-500 ${
					shrinkNav
						? `py-2 ${menuOpen ? "bg-transparent" : "bg-theme"}`
						: "py-10 bg-transparent"
				}`}>
				{/* Hamburger / X */}
				<div className="flex items-center justify-self-start px-4">
					{!menuOpen ? (
						<Menu
							onClick={() => setMenuOpen(true)}
							className={`w-7 h-7 md:w-8 md:h-8 stroke-[1.5] cursor-pointer hover:scale-110 transition-transform duration-500 ${
								shrinkNav ? "text-background" : "text-theme"
							}`}
						/>
					) : (
						<LucideX
							onClick={() => setMenuOpen(false)}
							className={`w-7 h-7 md:w-8 md:h-8 stroke-[1.5] cursor-pointer hover:scale-110 transition-transform duration-500 ${
								shrinkNav ? "text-background" : "text-theme"
							}`}
						/>
					)}
				</div>

				{/* Logo */}
				<Link
					href={"/"}
					className={`title-text font-twinkle uppercase cursor-pointer text-center transition-all hover:scale-110 duration-500 ${
						shrinkNav
							? "text-sm md:text-xl text-background"
							: "text-xl md:text-2xl text-theme"
					}`}>
					<p>The</p>
					<p>Himalayan</p>
				</Link>

				{/* Right Section */}
				<div className="flex items-center justify-self-end gap-3 px-4">
					<Phone
						className={`w-6 h-6 stroke-[1.5] hover:scale-110 transition-all duration-500 cursor-pointer ${
							shrinkNav
								? "text-background hover:text-background/70"
								: "text-theme hover:text-theme/70"
						}`}
					/>
					<Link href={"/contact"}>
						<button
							className={`hidden md:block px-4 py-2 text-sm font-light hover:scale-110 transition-all duration-500 cursor-pointer ${
								shrinkNav
									? "bg-background text-theme hover:bg-background/80"
									: "bg-theme text-white hover:bg-theme/80"
							}`}>
							Enquire
						</button>
					</Link>
				</div>
			</nav>

			{/* FULLSCREEN MENU OVERLAY */}
			<div
				className={`fixed w-dvw h-dvh inset-0 z-40 transition-all duration-500 ease-out  ${
					menuOpen
						? "opacity-100 translate-y-0 pointer-events-auto"
						: "opacity-0 -translate-y-10 pointer-events-none"
				}`}
				style={{
					backgroundImage: `url(${FullscreenMenuBg.src})`,
					backgroundSize: "cover",
					backgroundPosition: "center",
				}}>
				<div className="absolute inset-0 bg-black/50" />
				{/* Menu content */}
				<div className="border relative w-dvw h-dvh mt-20 flex flex-col items-start px-2 md:flex-row  md:justify-around items-left md:items-start gap-5 md:px-0 md:py-50 text-xl md:text-2xl lg:text-3xl leading-10 tracking-widest font-light text-white">
					{navLinks.map((item) => (
						<div
							key={item.name}
							className="flex flex-col items-start ">
							{/* MAIN NAME */}
							<Link
								href={item.url}
								onClick={() => setMenuOpen(false)}
								className="text-3xl inline-block cursor-pointer hover:scale-x-105 transition-transform duration-200 text-center md:text-left">
								{item.name}
							</Link>

							{/* SUBTITLES */}
							{item.subtitles && (
								<div className="flex gap-1 mt-2 text-3xl font-extralight tracking-wider justify-center md:justify-start">
									{item.subtitles.map((subtitle, i) => (
										<div
											key={i}
											className="flex items-center">
											{i > 0 && (
												<span className="px-1 text-xs lg:text-sm select-none">
													|
												</span>
											)}
											<Link
												href={subtitle.link}
												onClick={() =>
													setMenuOpen(false)
												}
												className="text-xs lg:text-sm cursor-pointer hover:scale-x-110 transition-transform duration-200">
												{subtitle.name}
											</Link>
										</div>
									))}
								</div>
							)}
						</div>
					))}
				</div>
			</div>
		</>
	);
};

export default NavBar;
