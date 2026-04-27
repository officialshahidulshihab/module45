import Link from 'next/link';
import React from 'react';
import user from "@/assets/user.png"
import Image from 'next/image';
import NavLink from './NavLink';

const Navbar = () => {
    return (
        <div className='flex justify-between items-center mt-6 container mx-auto'>
            <div></div>
           <div className='text-[#706F6F] flex gap-4 items-center'>
            <li type="none"><NavLink href="/">Home</NavLink></li>
            <li type="none"><NavLink href="/about">About</NavLink></li>
            <li type="none"><NavLink href="/career">Career</NavLink></li>
            
           </div>
           <div className='flex gap-4 items-center'>
            <Image src={user} alt='user avatar' width={60} height={60}></Image>
            <Link href={'/login'}><button className='btn text-white bg-[#403F3F]'>Login</button></Link>

           </div>
        </div>
    );
};

export default Navbar;