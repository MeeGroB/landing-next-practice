import Image from "next/image"
import Wrapper from "./layout/wrapper"
import { Button } from "./ui/button"
export default function ConsultingSection() {
  return (
    <section className='py-20 bg-[#e1e4eb] relative min-h-[70vh] flex items-center'>
      <Image fill src="./decor.svg" alt="" className="object-contain invert py-4" />
      <Wrapper className="relative">
        <div className="text-center">
          <h2 className="text-4xl font-bold leading-[1.1] font-raleway">
            Quality Consulting
          </h2>
          <p className="text-2xl leading-[1.8] font-open-sans mt-8 max-w-[878px] mx-auto">
            Our experts know how to solve your company&apos;s issues. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
          <Button className="mt-5">
            Learn more
          </Button>
        </div>
      </Wrapper>
    </section>
  )
}
