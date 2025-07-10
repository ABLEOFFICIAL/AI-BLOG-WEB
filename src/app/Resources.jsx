import React from "react";
import { SectionHeader } from "./Features";

export const resources = [
  {
    img: "/Icon (8).png",
    h1: "Ebooks",
    p1: "Explore our collection of ebooks covering a wide spectrum of future technology topics.",
    btn1: "Download Ebooks Now",
    p2: "Downloaded By",
    h2: "10k + Users",
    image2: [
      "/Image (3).png",
      "/Image.png",
      "/Image (1).png",
      "/Image (2).png",
    ],
    h3: "Variety of Topics",
    p3: "Topics include AI in education (25%), renewable energy (20%), healthcare (15%), space exploration (25%), and biotechnology (15%).",
    img3: "/Image (4).png",
    p4: "Total Ebooks",
    h4: "Over 100 ebooks",
    p5: "Download Formats",
    h5: "PDF format for access.",
    p6: "Average Author Expertise",
    h6: "Ebooks are authored by renowned experts with an average of 15 years of experience",
  },
  {
    img: "/Group.png",
    h1: "Whitepapers",
    p1: "Dive into comprehensive reports and analyses with our collection of whitepapers. ",
    btn1: "Download Whitepapers Now",
    p2: "Downloaded By",
    h2: "10k + Users",
    image2: [
      "/Image7.png",
      "/Image (8).png",
      "/Image (9).png",
      "/Image (10).png",
    ],
    h3: "Topics Coverage",
    p3: "Whitepapers cover quantum computing (20%), AI ethics (15%), space mining prospects (20%), AI in healthcare (15%), and renewable energy strategies (30%).",
    img3: "/Image (5).png",
    p4: "Total Whitepapers",
    h4: "Over 50 whitepapers",
    p5: "Download Formats",
    h5: "PDF format for access.",
    p6: "Average Author Expertise",
    h6: "Whitepapers are authored by subject matter experts with an average of 20 years of experience.",
  },
];

const Resources = () => {
  return (
    <div>
      <SectionHeader
        h="316px"
        subtext="Your Gateway to In-Depth Information"
        title="Unlock Valuable Knowledge with FutureTech's Resources"
        children="View All Resources"
        href="/blogs"
      />
    </div>
  );
};

export default Resources;
