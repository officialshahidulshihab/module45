import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSide = () => {
    return (
        <div className='col-span-3 container mx-auto'>
            <h2 className='font-bold mb-2'>Login With</h2>
            <div className='flex flex-col gap-2'>
                <button className='text-blue-500 btn'><FaGoogle />Login with Google</button>
                <button className='text-black btn'><FaGithub />Login with Github</button>
            </div>
        </div>
    );
};

export default RightSide;