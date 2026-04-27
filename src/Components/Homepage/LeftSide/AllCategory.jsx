import Link from "next/link";

import React from "react";

const AllCategory = ({ allCategory, activeID }) => {
  return (
    <div>
      {allCategory.map((category, ind) => (
        <Link href={`category/${category.category_id}`} key={ind}>
          <li
            className={`
                ${activeID===category.category_id && "bg-slate-100"}
                
                 p-2 rounded-md font-bold text-center text-md 
        `}
            key={ind}
          >
            {category.category_name}
          </li>
        </Link>
      ))}
    </div>
  );
};

export default AllCategory;



// ${ind === 0 ? "bg-gray-200 font-semibold" : "hover:bg-gray-100"}