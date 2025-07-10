import React from "react";

const BlogCards = ({ children }) => {
  return (
    <div className="bg-[--var(dark-08)] border-b-[1px] border-[var(--dark-15)] py-[60px]">
      <div className="max-w-[1440px] mx-auto flex items-start gap-10 justify-between">
        {children}
      </div>
    </div>
  );
};

export default BlogCards;
