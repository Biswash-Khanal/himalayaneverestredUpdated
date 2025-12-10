"use client";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation"; // to detect homepage
import { navLinks } from "@/public/assets/nav";
import { useLenis } from "lenis/react";
import { LucideX, Menu, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NavigationMenuBackgroundImage } from "@/public/assets/media";

const NavBar = () => {
	const pathname = usePathname();
	const isHome = pathname === "/"; // only run animation on homepage

	const [isShrunk, setIsShrunk] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const lenis = useLenis();

	const [logoLoaded, setLogoLoaded] = useState(false); // to control animation end

	useEffect(() => {
		const handleScroll = () => setIsShrunk(window.scrollY > 20);
		handleScroll();
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		if (menuOpen) lenis?.stop();
		else lenis?.start();
	}, [menuOpen, lenis]);

	const shrinkNav = isShrunk || menuOpen;

	return (
		<>
			{/* NAVBAR */}
			<nav
				className={`fixed top-0 left-0 w-full z-50 grid grid-cols-3 transition-all duration-500 ${
					shrinkNav
						? `py-2 ${menuOpen ? "bg-transparent" : "bg-theme"}`
						: "py-10 bg-transparent"
				}`}>
				{/* Hamburger / X */}
				<div className="flex items-center justify-self-start px-4">
					{!menuOpen ? (
						<Menu
							onClick={() => setMenuOpen(true)}
							className={`w-7 h-7 md:w-8 md:h-8 stroke-[1.5] cursor-pointer hover:scale-110 hover:text-background/70 transition-all duration-500 ${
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
				<div className="relative flex justify-center">
					<AnimatePresence>
						{isHome && !logoLoaded && (
							<motion.div
								initial={{ scale: 5, y: "50vh", opacity: 0 }}
								animate={{ scale: 1, y: 0, opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{ duration: 1.5, ease: "easeIn" }}
								className="absolute top-0 left-1/2 transform -translate-x-1/2 z-50 text-background"
								onAnimationComplete={() => setLogoLoaded(true)}>
								<p
									className={`title-text font-twinkle uppercase        ${
										shrinkNav
											? "text-sm md:text-xl "
											: "text-xl md:text-2xl "
									}`}>
									The <br />
									Himalayan
								</p>
							</motion.div>
						)}
					</AnimatePresence>

					{/* Navbar Logo */}
					<Link
						href="/"
						onClick={() => setMenuOpen(false)}
						className="cursor-pointer">
						<motion.div
							initial={
								isHome && !logoLoaded ? { opacity: 0 } : {}
							}
							animate={{ opacity: 1 }}
							transition={{
								delay: isHome && !logoLoaded ? 1.5 : 0,
								duration: 0,
							}}
							className={`
      title-text font-twinkle uppercase text-center 
      transition-all hover:scale-110 duration-500
      ${
			shrinkNav
				? "text-sm md:text-xl text-background"
				: "text-xl md:text-2xl text-theme"
		}
    `}>
							<p>
								The <br />
								Himalayan
							</p>
						</motion.div>
					</Link>
				</div>

				{/* Right Section */}
				<div className="flex items-center justify-self-end gap-3 px-4">
					<Link href="tel:+9779768908355">
						<Phone
							className={`w-6 h-6 stroke-[1.5] hover:scale-110 transition-all duration-500 ${
								shrinkNav
									? "text-background hover:text-background/70"
									: "text-theme hover:text-theme/70"
							}`}
						/>
					</Link>
					<Link href={"mailto:info@himalayaneverest.com"}>
						<button
							className={`hidden lg:block px-4 py-2 text-sm font-light hover:scale-110 transition-all duration-500 cursor-pointer ${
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
			<AnimatePresence>
				{menuOpen && (
					<motion.div
						initial={{ opacity: 0, y: -40 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -40 }}
						transition={{ duration: 0.45, ease: "easeOut" }}
						className="fixed w-dvw h-dvh inset-0 z-40"
						style={{
							backgroundImage: `url(${NavigationMenuBackgroundImage[0]})`,
							backgroundSize: "cover",
							backgroundPosition: "center",
						}}>
						<div className="absolute inset-0 bg-theme/80" />

						{/* MENU CONTENT */}
						<motion.div
							className="
          relative w-dvw h-dvh mt-15 lg:mt-20 
          flex flex-col lg:flex-row
          lg:justify-around 
          px-4 lg:px-5
          lg:py-20 
          gap-3 
          text-2xl lg:text-3xl xl:text-4xl
          leading-10 tracking-widest font-light text-white
        "
							variants={{
								hidden: { opacity: 0 },
								show: {
									opacity: 1,
									transition: { staggerChildren: 0.15 },
								},
							}}
							initial="hidden"
							animate="show">
							{navLinks.map((item) => (
								<motion.div
									key={item.name}
									variants={{
										hidden: { opacity: 0, y: 20 },
										show: { opacity: 1, y: 0 },
									}}
									transition={{ duration: 0.4 }}
									className="flex flex-col items-start w-full lg:w-auto">
									{/* MAIN NAME */}
									<Link
										href={item.url}
										onClick={() => setMenuOpen(false)}
										className="
                relative group 
                text-md lg:text-4xl
                inline-block cursor-pointer 
                transition-transform duration-200
              ">
										{item.name}
										<span className="absolute left-0 -bottom-1 h-0.5 bg-white w-0 group-hover:w-full transition-all duration-300" />
									</Link>

									{/* SUBTITLES */}
									{item.subtitles && (
										<div
											className="
      flex flex-col
      gap-1
      mt-1 lg:mt-3
      font-extralight tracking-wider
      w-full
    ">
											{item.subtitles.map(
												(subtitle, i) => (
													<div
														key={i}
														className="flex items-center">
														<Link
															href={subtitle.link}
															onClick={() =>
																setMenuOpen(
																	false
																)
															}
															className="
            relative group 
            text-sm lg:text-lg 
            inline-block cursor-pointer
            transition-transform duration-200
          ">
															{subtitle.name}
															<span className="absolute left-0 -bottom-1 h-px bg-white w-0 group-hover:w-full transition-all duration-300" />
														</Link>
													</div>
												)
											)}
										</div>
									)}
								</motion.div>
							))}

							<motion.div
								variants={{
									hidden: { opacity: 0, y: 20 },
									show: { opacity: 1, y: 0 },
								}}
								transition={{ duration: 0.4 }}
								className="block lg:hidden ">
								<Link
									href="/contact"
									onClick={() => setMenuOpen(false)}>
									<button
										className="
                px-6 py-1 
                text-base font-light 
                bg-white text-theme 
                cursor-pointer
                tracking-wider
                hover:bg-white/80 
                transition-all duration-300
              ">
										Enquire
									</button>
								</Link>
							</motion.div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};

export default NavBar;
