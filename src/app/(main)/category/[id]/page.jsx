import Leftside from '@/Components/Homepage/LeftSide/Leftside';
import MiddleSide from '@/Components/Homepage/middleside/MiddleSide';
import RightSide from '@/Components/Homepage/RightSide/RightSide';
import React from 'react';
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
const NewsCategoryPage =async ({params}) => {
    const {id}=await params;
    console.log(id);
    const allNews = await getAllCategoryNews(id);
    return (
         <div className='container mx-auto grid grid-cols-12 mt-6 gap-5'>
            <Leftside></Leftside>
            <MiddleSide  allNews={allNews}></MiddleSide>
            <RightSide></RightSide>
        </div>
    );
};

export default NewsCategoryPage;