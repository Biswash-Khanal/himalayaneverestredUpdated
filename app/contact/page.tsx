import { Images } from "@/public/assets/media";
import Image from "next/image";

const ContactPage = () => {
  return (
    <section className="flex flex-col items-center justify-center">
      {/* Header */}
      <div className="h-[40dvh] pt-50 flex flex-col items-center">
        <h1 className="">
			<p className="font-normal text-5xl">Contact Us</p>
		</h1>
        <hr className="border-t-2 w-[20dvw] border-theme " />
      </div>

      {/* Image */}
      <div className="h-[60dvh] w-full relative">
        <Image
          src={Images.ContactUsImage}
          alt="Contact Hero"
          fill
           // ensures the image covers the div
        />
      </div>
    </section>
  );
};

export default ContactPage;
