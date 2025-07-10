import React from "react";
import Navbar from "../components/Navbar";
import Hero from "./Hero";
import Features from "./Features";
import Explore from "./Explore";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Explore />
    </main>
  );
}
