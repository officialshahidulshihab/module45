import Link from 'next/link';
import React from 'react';

const NotFoundPage = () => {
    return (
        <div className='h-[80vh] flex justify-center items-center flex-col'>
            <h2 className='text-5xl font-bold text-purple-500 text-center'>Oops! Page Not Found </h2>
            <Link href={"/"}><button className='btn btn-primary mt-3 '>Back to Home</button></Link>
        </div>
    );
};

export default NotFoundPage;