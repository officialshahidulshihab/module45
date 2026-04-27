
import { da } from "date-fns/locale";

import Link from "next/link";

import React from "react";
import AllCategory from "./AllCategory";

const getAllCategory = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const data = await res.json();
  return data.data;
};

const Leftside = async () => {
  const category = await getAllCategory();
  const allCategory = category.news_category;
  
 
  return (
    <div className="col-span-3 container mx-auto">
      <h2>All Category</h2>
      
        <ul className="flex flex-col gap-3 ">
          <AllCategory allCategory={allCategory} activeID={"03"}></AllCategory>
        </ul>
     
    </div>
  );
};

export default Leftside;
