import { ContactInfoItem } from "@/public/assets/definitions";
import Link from "next/link";
import React from "react";

const ContactSection = ({
	contactInfo,
}: {
	contactInfo: ContactInfoItem[];
}) => {
	return (
		<section className="w-full pb-10  mt-10">
			<div className="mx-auto max-w-[90dvw] sm:max-w-[80dvw] lg:max-w-[60dvw]  border-l border-r border-theme py-10 flex flex-col items-center gap-8 ">
				{contactInfo.map((item) => (
					<div
						key={item.name}
						className="flex flex-col items-center">
						<item.icon className="text-theme w-10 h-10" />
						{item.link ? (
							<Link
								href={item.link}
								className="text-center font-light whitespace-pre-line tracking-wider">
								{item.text}
							</Link>
						) : (
							<p className="text-center font-light whitespace-pre-line tracking-wider">
								{item.text}
							</p>
						)}
					</div>
				))}
			</div>
			<hr className="border-t-2 w-[90dvw] mx-auto border-theme mt-20 " />
		</section>
	);
};

export default ContactSection;
