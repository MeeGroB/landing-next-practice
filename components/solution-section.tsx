import Image from 'next/image'
import React from 'react'
import ImageCredit from './image-credit'
import { MdPlayArrow } from 'react-icons/md'
import { Button } from './ui/button'

export default function SolutionSection() {
  return (
    <section className='bg-black text-white pb-20'>
      <div className='grid grid-cols-1 md:grid-cols-2 items-center gap-12'>
        <div className='relative w-full aspect-square'>
          <Image src="/solution.jpg" alt="" fill className='object-cover'/>
        </div>
        <div className='lg:pl-[228px] p-9'>
          <h3 className='text-4xl md:text-5xl font-raleway font-semibold hyphens-auto'>
            IT Solution Strategy Development
          </h3>
          <ImageCredit className='mt-10' />
          <ul className="mt-8">
            <li className='text-xl flex items-center gap-2 pb-2'>
              <MdPlayArrow className="text-[#028bc7]" />
              Duis aute irure dolor{" "}
            </li>

            <li className='text-xl flex items-center gap-2 pb-2'>
              <MdPlayArrow className="text-[#028bc7]" />
              Ut enim ad minim
            </li>
          </ul>

          <Button className='mt-8'>Learn more</Button>
        </div>
      </div>
    </section>
  )
}
