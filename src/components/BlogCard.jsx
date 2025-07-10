import React from "react";
import BlogCards from "./BlogCards";
import Mybtn from "./Mybtn";
import { Arrow } from "./Navbar";

const BlogCard = ({
  img,
  name,
  position,
  date,
  title,
  text,
  children,
  comment,
  share,
}) => {
  return (
    <BlogCards>
      <div className="flex items-center gap-2.5 w-[305px] h-[60px]">
        <img src={img} className="w-[60px] h-[60px] bg-cover bg-center" />
        <div className="flex flex-col ">
          <h6>{name}</h6>
          <p>{position}</p>
        </div>
      </div>
      <div className="w-[935px] h-[171px] flex gap-10 items-center">
        <div className="w-[935px] h-[171px] flex flex-col gap-6">
          <span className="hp">{date}</span>
          <div className="h-[63px] w-[768px]">
            <h4>{title}</h4>
            <p>{text}</p>
          </div>
          <div className="h-[33px] gap-2 flex items-center">
            <>{children}</>
            <span className="smallp bg-[var(--dark-10)] border-[1px] border-[var(--dark-15)] rounded-[100px] px-3 py-1.5 flex items-center gap-2  cursor-pointer">
              <img src="/icon (6).png" alt="" />
              <span>{comment}</span>
            </span>
            <span className="smallp bg-[var(--dark-10)] border-[1px] border-[var(--dark-15)] rounded-[100px] px-3 py-1.5 flex items-center gap-2  cursor-pointer">
              <img src="/icon (7).png" alt="" />
              <span>{share}</span>
            </span>
          </div>
        </div>
        <div className="flex justify-center items-center">
          <Mybtn
            href={"/blogs"}
            className="bg-[var(--dark-08)] border-[1px] border-[var(--dark-15)] rounded[8px] whitespace-nowrap px-3 py-3.5 rounded-lg flex items-center w-[127px] h-[49px]"
          >
            <p>View Blog</p>
            <Arrow />
          </Mybtn>
        </div>
      </div>
    </BlogCards>
  );
};

export default BlogCard;
