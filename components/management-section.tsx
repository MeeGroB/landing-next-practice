import React from 'react'
import Wrapper from './layout/wrapper'
import Image from 'next/image'
import ImageCredit from './image-credit'
import { Button } from './ui/button'

export default function ManagementSection() {
  return (
    <section className='py-20'>
      <Wrapper className='flex flex-col md:flex-row items-center gap-12'>
        <div className='w-full min-h-[40vh] grid gap-8 items-center md:grid-cols-2 md:grid-rows-2 md:place-items-center'>

          <Image
            src="/person1.jpg"
            alt=""
            height={400}
            width={400}
            className="object-cover block md:row-start-1 md:col-start-1 md:col-end-2"
          />
          <Image
            src="/person2.jpg"
            alt=""
            height={400}
            width={400}
            className="object-cover block md:row-start-2 md:col-start-1 md:col-end-2"
          />
          <Image
            src="/person3.jpg"
            alt=""
            height={400}
            width={400}
            className="object-cover block md:row-span-2  md:col-start-2 md:row-start-1 md:self-center"
          />

        </div>

        <div className='w-full text-center md:text-left'>
          <h3 className='text-4xl md:text-5xl font-raleway font-bold hyphens-auto'>
            Our Management consulting services
          </h3>

          <p className='font-open-sans mt-10 leading-[1.6]'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Possimus necessitatibus vitae rem laborum id cum reprehenderit quisquam, corporis magni repellendus dolorem iste sapiente voluptates obcaecati laudantium nisi. Nemo, doloribus sapiente!
          </p>
          <ImageCredit linkClass='border-black' className='mt-10'/>
          <Button className='mt-8'>Learn more</Button>
        </div>

      </Wrapper>
    </section>
  )
}
