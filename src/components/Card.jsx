import React from "react";

export default function Card({ children }) {
  return (
    <div className="w-[363.5px] h-[154px] flex flex-col justify-center p-[30px] gap-4 rounded-[10px] bg-[var(--dark-10)] border-[1px] border-[var(--dark-15)]">
      {children}
    </div>
  );
}
