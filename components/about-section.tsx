import ImageCredit from "./image-credit";
import Wrapper from "./layout/wrapper";
import Image from "next/image";
import { Button } from "./ui/button";

export default function AboutSection() {
  return (
    <section className="py-20 bg-[#1b1b1a] text-white">
      <Wrapper className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        <div className="relative w-full aspect-square overflow-hidden rounded-full">
          <Image src="/about.jpg" alt="" fill className="object-cover" />
        </div>
        <div className="w-full">
          <h3 className="text-5xl font-raleway">About Our Company</h3>
          <p className="font-open-sans mt-10">Ultricies leo integer malesuada nunc vel rosus commodo viverra maecenas. Lobortis elementum nibh tellus molestie nunc non. Aliquet bibendum</p>

          <ImageCredit className="mt-10" />
          <Button className="mt-8">Learn more</Button>
        </div>
      </Wrapper>
    </section>
  )
}
