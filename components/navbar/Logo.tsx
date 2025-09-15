import React from 'react'
import { HiHome } from "react-icons/hi2";
import { Button } from '../ui/button';
import Link from 'next/link';

function Logo() {
  return (
    <Button size="icon" asChild>
      <Link href='/'>
      <HiHome className='w-6 h-6' />
      </Link>
    </Button>
    

  )
}

export default Logo
