import { contactInfo } from "@/public/assets/data";
import { ContactPageImages } from "@/public/assets/media";

import Image from "next/image";

const ContactPage = () => {
	return (
		<>
			<section className="flex flex-col items-center justify-center h-dvh mt-10 ">
				{/* Header */}
				<div className=" h-[10dvh]  flex flex-col items-center justify-between">
					<h1 className="">
						<p className="font-bold md:text-6xl">Contact Us</p>
					</h1>
					<div className="flex flex-col items-center justify-center">
						<hr className="border-t-6 w-[30dvw] border-theme rounded-2xl " />
						<hr className="border-t-2 w-dvw border-theme " />
					</div>
				</div>

				{/* Image */}
				<div className="w-dvw h-[70dvh] relative ">
					<Image
						src={ContactPageImages.ContactImage1}
						alt="Contact Hero"
						fill
						className="object-cover object-bottom"
					/>
				</div>
			</section>
			<section className="w-full pb-20">
				<div className="mx-auto max-w-[600px] border-l border-r border-theme py-10 flex flex-col items-center gap-8">
					{contactInfo.map((item) => (
						<div
							key={item.name}
							className="flex flex-col items-center">
							<item.icon className="text-theme w-10 h-10" />
							<p className="text-center font-light whitespace-pre-line">
								{item.text}
							</p>
						</div>
					))}
				</div>
			</section>
			<hr className="border-t-2 w-[90dvw] mx-auto border-theme pb-10 " />
		</>
	);
};

export default ContactPage;
