import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Logo() {
  return (
    <Link href="/">
        <Image 
            height={32}
            width={64}
            src="/logo.png"
            alt=""
        />
    </Link>
  )
}
