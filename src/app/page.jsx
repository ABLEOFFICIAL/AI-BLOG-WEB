import React from "react";
import Navbar from "../components/Navbar";
import Hero from "./Hero";
import Features from "./Features";
import Explore from "./Explore";
import Resources from "./Resources";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Explore />
      <Resources />
    </main>
  );
}
