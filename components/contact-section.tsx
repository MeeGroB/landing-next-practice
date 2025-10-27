import Image from "next/image";
import { IconType } from "react-icons";
import { FaLocationDot, FaPhone } from "react-icons/fa6";
import Wrapper from "./layout/wrapper";
import ImageCredit from "./image-credit";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

type OfficeSection = {
  id: string;
  icon: IconType;
  heading: string;
  items: string[];
};

const OFFICE_SECTIONS: OfficeSection[] = [
  {
    id: "location",
    icon: FaLocationDot,
    heading: "Our Office Location",
    items: [
      "The Interior Design Studio Company",
      "The Courtyard, Al Quoz 1, Colorado, USA",
    ],
  },
  {
    id: "phone",
    icon: FaPhone,
    heading: "Phone (Landline)",
    items: ["+ 912 3 567 8987", "+ 912 5 252 3336"],
  },
];

export default function ContactSection() {
  return (
    <section className="py-20 relative">
      <Image src="/contact-bg.jpg" alt="" fill className="object-cover" />
      <div className="bg-black/10 inset-0 absolute"></div>
      <Wrapper className="relative">
        <div className="text-center">
          <h2 className="font-raleway text-3xl hyphens-auto font-bold leading-[1.1] text-[#2678a5] | max-w-[878px] mx-auto">
            {" "}
            Preparing for your success, we provide truly prominent IT solutions
          </h2>
          <ImageCredit className="mt-10" linkClass="border-black" />

          <form className="bg-white p-8 mt-8 grid grid-cols-1 md:grid-cols-5 gap-4 max-w-[878px] mx-auto">
            <Input className="md:col-span-2" placeholder="Enter your Name" />
            <Input className="md:col-span-2" placeholder="Enter a valir email address" />
            <Button className="h-12 w-full md:col-span-1">
              Submit
            </Button>
          </form>
        </div>

        <div className="mt-[196px] grid grid-cols-1 md:grid-cols-2">
          {OFFICE_SECTIONS.map((section)=>(
            <div className="flex gap-8 bg-white p-8" key={section.id}>
              <section.icon className="text-[#2678a5] size-8" />
              <div>
                <h6 className="text-xl font-open-sans font-bold hyphens-auto">
                  {section.heading}
                </h6>
                <ul className="font-open-sans leading-[1.6] mt-5">
                  {section.items.map((item,idx)=>(
                    <li key={idx}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </section>
  )
}
