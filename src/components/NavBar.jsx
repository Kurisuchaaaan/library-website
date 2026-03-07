import SearchIcon from '@/lib/icons/SearchIcon'
import Image from 'next/image'
import React from 'react'
import booklogo from '../image/booklogo.svg' 
import Link from 'next/link'

const NavBar = () => {
  return (
    <nav className='flex bg-red-950 w-full p-2 justify-between'>

        <Link href="/home">
            <  
                Image alt='logo' src={booklogo} width={25} height={25}
            />
        </Link>
        <div className='flex justify-center w-1/4 items-center border rounded-full space-x-1 px-2'>
            <SearchIcon/>
            <input className="border-none outline-none focus:outline-none w-full"placeholder='searchbar' />
        </div>
        <div>
            <button className='bg-amber-400 py-2 px-3.5 rounded-full'>Login</button>
        </div>
    </nav>
  )
}

export default NavBar