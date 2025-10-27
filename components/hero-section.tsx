import Image from "next/image";
import Wrapper from "./layout/wrapper";
import ImageCredit from "./image-credit";


export default function HeroSection() {
  return (
    <section className='text-white relative'>
      <Image
        fill
        className="object-cover object-center"
        src="/hero.jpeg"
        alt=""
      />

      <div className="bg-black/40 inset-0 absolute"></div>
      <Wrapper className="min-h-[82vh] flex items-end relative">
        <div className=" py-20 md:flex md:justify-between md:gap-12">
          <h1 className="md:w-full text-5xl font-raleway uppercase leading-[1.1] tracking-[2px] font-bold">
            Creative-thinking for businesses
          </h1>
          <div className="mt-16 md:mt-0 md:w-full">
            <p className="uppercase leading-[1.6] tracking-[2px]">
              Imposible is just a big word thrown by small men who find it easier ti live in the world they&apos;ve been given, than to explore the power they have to change it. Impossible is not a fact. It&apos;s an opinion.
            </p>
            <ImageCredit/>
          </div>
        </div>

      </Wrapper>

    </section>
  )
}
