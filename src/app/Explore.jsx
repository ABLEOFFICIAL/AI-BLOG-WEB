import React from "react";
import { SectionHeader } from "./Features";
import Filter from "./Filter";

export default function Explore() {
  return (
    <div className="h-auto">
      <SectionHeader
        h="259px"
        subtext="A Knowledge Treasure Trove"
        title="Explore FutureTech's In-Depth Blog Posts"
        children="View All Blogs"
        href="/blogs"
      />
      <Filter />
    </div>
  );
}
