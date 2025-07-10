import React from "react";
import Mybtn from "./Mybtn";
import Navlinks from "@/app/Navlinks";

export function Arrow() {
  return <img src="/Icon.png" alt="arrow icon" />;
}
export function ArrowYellow() {
  return (
    <img
      src="/arrow.png"
      alt="arrow icon"
      className="bg-[var(--yellow-55)] rounded-full p-2"
    />
  );
}

export default function Navbar() {
  return (
    <main>
      <div className="bg-[#141414] h-[45px] flex justify-center items-center">
        <div className="max-w-[1440px] mx-auto flex items-center justify-center gap-2">
          {/* Desktop version */}
          <div className="hidden md:flex items-center gap-2">
            <p>
              Subscribe to our Newsletter For New & latest Blogs and Resources
            </p>
            <Arrow />
          </div>

          {/* Mobile version */}
          {/* <div className="flex md:hidden items-center gap-2">
            <p>Subscribe to our Newsletter For Blogs and Resources</p>
            <Arrow />
          </div> */}
        </div>
      </div>

      <div className="h-[81px] px-[80px] bg-[var(--dark-10)] flex justify-center items-center border-t-[1px] border-b-[1px] border-[var(--gray-60)]">
        <div className="w-[1440px] flex items-center justify-between">
          <img src="/Logo (1) 2.png" alt="Logo" />
          <Navlinks />

          <Mybtn
            href="/contact-us"
            className="bg-[var(--yellow-55)] text-[var(--black)] rounded-[6px] px-4 py-2"
          >
            Contact Us
          </Mybtn>
        </div>
      </div>
    </main>
  );
}
