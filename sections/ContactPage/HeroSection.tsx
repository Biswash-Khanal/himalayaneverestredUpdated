import Image from "next/image";

const HeroSection = ({
	ContactPageImages,
}: {
	ContactPageImages: string[];
}) => {
	return (
		<section className="flex flex-col mt-45  ">
			{/* Header */}
			<div className="   flex flex-col items-center justify-between pb-1">
				<h1 className="">
					<p className="font-normal md:text-6xl">Contact Us</p>
				</h1>
				<div className="flex flex-col items-center justify-center">
					<hr className="border-t-6 w-[70dvw] border-theme rounded-2xl " />
					<hr className="border-t-2 w-dvw border-theme " />
				</div>
			</div>

			{/* Image */}
			<div className="mx-auto w-dvw h-svh relative ">
				<Image
					src={ContactPageImages[0]}
					alt="Contact Hero"
					fill
					className="object-cover object-center"
					priority
					loading="eager"
					sizes="(max-width:768px) 100svh,100dvw"
				/>
			</div>
		</section>
	);
};

export default HeroSection;
