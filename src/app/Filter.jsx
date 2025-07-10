"use client";
import BlogCard from "@/components/BlogCard";
import React, { useState } from "react";

export const blogs = [
  {
    img: "/Image.png",
    name: "John Techson",
    position: "Quantum Computing",
    date: "October 15, 2023",
    title: "The Quantum Leap in Computing",
    text: "Explore the revolution in quantum computing, its applications, and its potential impact on various industries.",
    likes: "24.5k",
    comments: "50",
    shares: "20",
    liked: true,
  },
  {
    img: "/Image (1).png",
    name: "Sarah Ethicist",
    position: "AI Ethics",
    date: "November 5, 2023",
    title: "The Ethical Dilemmas of AI",
    text: "A deep dive into ethical challenges posed by AI, including bias, privacy, and transparency.",
    likes: "32k",
    comments: "72",
    shares: "18",
    liked: false,
  },
  {
    img: "/Image (2).png",
    name: "Astronomer X",
    position: "Space Exploration",
    date: "December 10, 2023",
    title: "The Mars Colonization Challenge",
    text: "Exploring the technical and logistical challenges of human colonization on Mars.",
    likes: "20k",
    comments: "31",
    shares: "12",
    liked: false,
  },
];

const Filter = () => {
  const [button, setButton] = useState("All");
  return (
    <div className=" bg-[var(--dark-08)]">
      <div className=" py-[40px] border-b-[1px] border-[var(--dark-15)]">
        <div className="max-w-[1440px] mx-auto flex justify-between items-center">
          {[
            "All",
            "Quantum Computing",
            "AI Ethics",
            "Space Exploration",
            "Biotechnology",
            "Renewable Energy",
          ].map((btn, idx) => {
            return (
              <span
                key={idx}
                onClick={() => setButton(btn)}
                className={`${
                  button == btn ? "bg-[var(--dark-10)]" : "bg-transparent"
                } border-[1px] border-[var(--dark-15)] rounded-[7px] w-[201.67px] h-[69px] flex justify-center items-center cursor-pointer`}
              >
                <p>{btn}</p>
              </span>
            );
          })}
        </div>
      </div>
      {/* blogs */}
      {blogs.map((blog, idx) => {
        return (
          <BlogCard
            key={idx}
            img={blog.img}
            name={blog.name}
            position={blog.position}
            date={blog.date}
            title={blog.title}
            text={blog.text}
            children={
              blog.liked ? (
                <span className="smallp bg-[var(--dark-10)] border-[1px] border-[var(--dark-15)] rounded-[100px] px-3 py-1.5 flex items-center gap-2 cursor-pointer">
                  <img src="/Icon (5).png" className="w-5" />
                  <span className="smallp">{blog.likes}</span>
                </span>
              ) : (
                <span className="smallp bg-[var(--dark-10)] border-[1px] border-[var(--dark-15)] rounded-[100px] px-3 py-1.5 flex items-center gap-2  cursor-pointer">
                  <img src="/like.png" />
                  <span className="smallp">{blog.likes}</span>
                </span>
              )
            }
            comment={blog.comments}
            share={blog.shares}
          />
        );
      })}
    </div>
  );
};

export default Filter;
