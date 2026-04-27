"use client";
import Image from "next/image";
import React, { useState } from "react";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaEye, FaRegStar, FaStar } from "react-icons/fa";

const AllNews = ({ n }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mb-5 mt-3">
      <div className="bg-base-300 flex justify-between items-center">
        <div className="flex gap-2 items-center p-2">
          <Image
            src={n.author.img}
            alt={n.author.name}
            width={50}
            height={50}
            className="rounded-full"
          ></Image>
          <div className="">
            <p className="font-bold">{n.author.name}</p>
            <p className="text-base-600">{n.author.published_date}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 p-1">
          <CiBookmark />
          <CiShare2 />
        </div>
      </div>
      <h1 className="text-3xl font-bold mt-2 mb-2">{n.title}</h1>
      <Image
        className="mb-3 mx-auto"
        src={n.thumbnail_url}
        height={100}
        width={300}
        alt={n.title}
      ></Image>
      <p className={`${expanded ? "" : "line-clamp-3"} text-gray-700 mb-2`}>
        {n.details}
      </p>
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-[#FF8C47] mt-2"
      >
        {expanded ? "Show Less" : "Read More"}
      </button>
      <div className="divider"></div>
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <div className="text-[#FF8C47]  flex gap-1 items-center">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            
          </div>
          <p className="mt-3">{n.rating.number}</p>
        </div>
        <div className="flex items-center gap-2">
          <FaEye />
          <p>{n.total_view}</p>
        </div>
      </div>
    </div>
  );
};

export default AllNews;
