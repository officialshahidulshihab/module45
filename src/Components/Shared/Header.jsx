import Image from 'next/image';
import React from 'react';
import logo from "@/assets/logo.png"
import { format } from "date-fns";

const date=format(new Date() ,"EEE, MMM dd, yyyy");

const Header = () => {
    return (
        <div className='text-center space-y-2 mb-3'>
            <Image src={logo} alt='logo' width={300} height={200} className='mx-auto mt-6'></Image>
            <p className='text-[#706F6F]'>Journalism Without Fear or Favour</p>
            <p>{date}</p>
            
        </div>
    );
};

export default Header;