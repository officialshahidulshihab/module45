import React from 'react';
import Leftside from './LeftSide/Leftside';
import MiddleSide from './middleside/MiddleSide';
import RightSide from './RightSide/RightSide';
const getAllCategoryNews = async (id) => {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/category/${id}`
  );
  const data = await res.json();
  return data
};
const getAllCategory = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const data = await res.json();
  return data.data;
};
 const category = await getAllCategory();
  const allCategory = category.news_category;
  const id=allCategory.category_id
const HomePage =async () => {
    const allNews = await getAllCategoryNews("04");
    console.log(allNews);
    return (
        <div className='container mx-auto grid grid-cols-12 mt-6 gap-5'>
            <Leftside></Leftside>
            <MiddleSide  allNews={allNews}></MiddleSide>
            <RightSide></RightSide>
        </div>
    );
};

export default HomePage;