import AllNews from '@/Components/AllNews';
import React from 'react';

const MiddleSide = ({allNews}) => {
    return (
        <div className='col-span-6 container mx-auto'>
            <h2>Dragon News Home</h2>
            {
                allNews.data.map((n, ind)=><AllNews key={ind} n={n}></AllNews>)
            }
        </div>
    );
};

export default MiddleSide;