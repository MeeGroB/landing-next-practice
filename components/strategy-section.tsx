import React from 'react'
import ImageCredit from './image-credit'
import { Button } from './ui/button'
import Image from 'next/image'

export default function StrategySection() {
  return (
    <section className='bg-[#f3f6fb]'>
      <div className='grid grid-cols-1 md:grid-cols-2 items-center gap-12'>
        <div className='lg:pl-[228px] p-9'>
          <h3 className='text-4xl md:text-5xl font-raleway font-semibold hyphens-auto'>
            IT Strategy and Transformation
          </h3>

          <p className='font-open-sans mt-10 hyphens-auto'>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio, soluta provident? Laudantium aliquam ea sapiente autem itaque odio, libero eligendi.
          </p>

          <ImageCredit className='mt-10'/>
          <Button className="mt-10">Learn more</Button>
        </div>

        <div className='relative w-full aspect-square'>
          <Image src="/strategy.jpg" alt='' fill className='object-cover' />
        </div>
      </div>
    </section>
  )
}
