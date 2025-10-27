import Link from "next/link";
import Wrapper from "./layout/wrapper";

type FeatureCard = {
  id:string;
  number: string;
  title: string;
  description: string;
  href: string;
};

export const featureCards: FeatureCard[] = [
  {
    id: "mission",
    number: "01",
    title: "Mission",
    description:
      "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    href: "/mission",
  },
  {
    id: "strategy",
    number: "02",
    title: "Your Strategy",
    description:
      "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    href: "/strategy",
  },
  {
    id: "guidelines",
    number: "03",
    title: "Guidelines",
    description:
      "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    href: "/guidelines",
  },
  {
    id: "consulting",
    number: "04",
    title: "Consulting",
    description:
      "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    href: "/consulting",
  },
];

export default function FeatureCardsSection() {
  return (
    <section className="bg-[#1b1b1a] text-white py-20">
      <Wrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureCards.map((card)=> (
            <div key={card.id} className="bg-[#4e555f] p-8">
              <h2 className="font-raleway text-5xl leading-[1.1] font-bold">
                {card.number}
              </h2>
              <h5 className="font-raleway text-2xl capitalize mt-8">
                {card.title}
              </h5>
              <p className="font-open-sans leading-[1.6] text-[#b3b3b3] mt-5">
                {card.description}
              </p>
              <Link href="/" className="border-b mt-5 uppercase tracking-[2px] pb-1 inline-block">
                learn more
              </Link>
            </div>
          ))}
        </div>
      </Wrapper>
      
    </section>
  )
}
