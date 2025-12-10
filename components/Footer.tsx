import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";

const Footer = () => {
	return (
		<footer className="bg-theme text-background tracking-wider w-full ">
			<div className="max-w-7xl mx-auto">
				{/* Top Links */}
				<nav className="flex flex-col items-center gap-1 py-3 text-sm font-extralight px-6 md:flex-row md:justify-around">
					<Link
						href="/english/termsandconditions"
						className="hover:underline transition-all duration-500">
						Terms and Conditions
					</Link>
					<Link
						href="/english/privacypolicy"
						className="hover:underline">
						Privacy Policy
					</Link>
					<Link
						href="/english/accessibilitystatement"
						className="hover:underline">
						Accessibility Statement
					</Link>
				</nav>

				<hr className="h-px bg-background/30 border-0" />

				{/* Main Footer Blocks */}
				<div className="flex flex-col items-center gap-10 py-10 px-6 text-center md:flex-row md:justify-around">
					{/* Contact Section */}
					<section className="max-w-sm flex flex-col items-center justify-between gap-2">
						<h4 className="font-twinkle text-3xl text-center">
							Contact Us
						</h4>
						<hr className="h-px bg-background/40 border-0  w-full" />

						<div className="flex flex-col gap-6">
							<address className="not-italic">
								<p className="font-medium">Main Office</p>
								<span className="font-extralight text-sm">
									Astrek Complex, Amrit Marg, <br /> Thamel,
									Kathmandu, Nepal
								</span>
							</address>

							<address className="not-italic">
								<p className="font-medium">The Himalayan</p>
								<span className="font-extralight text-sm">
									by The Himalayan Chain Resort <br />{" "}
									Tyangboche, Everest, Nepal
								</span>
							</address>
						</div>
					</section>

					{/* Newsletter + Socials */}
					<section className="max-w-sm flex flex-col items-center justify-between gap-2 ">
						<Link
							href="mailto:info@himalayaneverest.com"
							className="text-sm font-light border-2 border-background px-6 py-3 rounded-md hover:bg-background/10 transition">
							Sign Up For The Newsletter
						</Link>

						<div className="flex flex-col items-center gap-2">
							<p>Connect With Us</p>
							<div className="flex gap-3 mt-1">
								<Link
									href="https://www.facebook.com/profile.php?id=61573917135560#"
									aria-label="Facebook">
									<Facebook className="w-6 h-6 stroke-1 cursor-pointer hover:text-background/70 transition" />
								</Link>
								<Link
									href="https://www.instagram.com/thehimalayan.luxurylodges/"
									aria-label="Instagram">
									<Instagram className="w-6 h-6 stroke-1 cursor-pointer hover:text-background/70 transition" />
								</Link>
							</div>

							<hr className="h-px bg-background/30 border-0 my-4 w-full" />

							<address className="font-extralight text-sm not-italic block">
								<Link href="mailto:info@himalayaneverest.com">
									info@himalayaneverest.com
								</Link>{" "}
								<br />
								<Link href="tel:+9779768908355">
									+977 9768908355
								</Link>
							</address>
						</div>
					</section>
				</div>

				<hr className="h-px bg-background/20 border-0" />

				{/* Copyright */}
				<div className="flex flex-col items-center gap-2 py-5 text-sm font-extralight text-center md:flex-row md:justify-between md:items-start md:px-2 ">
					<Link href="mailto:support@himalayaneverest.com">
						support@himalayaneverest.com
					</Link>
					<p>&copy; 2025 The Himalayan. All rights reserved.</p>
					<Link href="https://thebillioncodes.com/">
						Website by: TheBillionCodes
					</Link>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
