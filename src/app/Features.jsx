import Card from "@/components/Card";
import Mybtn from "@/components/Mybtn";
import { Arrow } from "@/components/Navbar";
import React from "react";

export const SectionHeader = ({ subtext, title, href, children, h }) => {
  return (
    <div
      className={`bg-[var(--dark-10)] h-[${h}] border-b-[1px] border-[var(--dark-15)] py-20`}
    >
      <div
        className={`max-w-[1440px]  mx-auto flex justify-between items-center`}
      >
        <div className="flex flex-col justify-center ">
          <h4 className="bg-[var(--dark-20)] rounded-sm text-center px-2 py-1 w-max">
            {subtext}
          </h4>
          <h2 className=" max-w-[1100px]">{title}</h2>
        </div>
        {href && (
          <Mybtn
            href={href}
            className="flex items-center gap-2 bg-[var(--dark-08)] border-[1px] border-[var(--dark-15)] rounded-lg px-5 py-[14px] w-max h-[49px]"
          >
            <p>{children}</p> <Arrow />
          </Mybtn>
        )}
      </div>
    </div>
  );
};

const Features = () => {
  const features = [
    {
      img: "/Icon (3).png",
      title: "Future Technology Blog",
      subtitle:
        "Stay informed with our blog section dedicated to future technology.",
      grid: [
        {
          title: "Quantity",
          text: "Over 1,000 articles on emerging tech trends and breakthroughs.",
        },
        {
          title: "Variety",
          text: "Articles cover fields like AI, robotics, biotechnology, and more.",
        },
        {
          title: "Frequency",
          text: "Fresh content added daily to keep you up to date.",
        },
        {
          title: "Authoritative",
          text: "Written by our team of tech experts and industry professionals.",
        },
      ],
    },
    {
      img: "/Icon (4).png",
      title: "Research Insights Blogs",
      subtitle:
        "Dive deep into future technology concepts with our research section.",
      grid: [
        {
          title: "Depth",
          text: "500+ research articles for in-depth understanding.",
        },
        {
          title: "Graphics",
          text: "Visual aids and infographics to enhance comprehension.",
        },
        {
          title: "Trends",
          text: "Explore emerging trends in future technology research.",
        },
        {
          title: "Contributors",
          text: "Contributions from tech researchers and academics.",
        },
      ],
    },
  ];
  return (
    <div className="h-[1155px] ">
      <SectionHeader
        h="259px"
        subtext="Unlock the Power of"
        title="FutureTech Features"
      />

      {features.map((feature, idx) => {
        return (
          <div
            key={idx}
            className="h-[448px] w-full bg-[var(--dark-08)] border-b-[1px] border-b-[var(--dark-15)]"
          >
            <div className="max-w-[1440px] mx-auto h-full   flex">
              <div className="w-[633px] h-full  flex items-center">
                <div className="h-[203px] w-[413px]  flex flex-col gap-[40px]">
                  <img
                    src={feature.img}
                    className="w-[69.29px] h-[60px] bg-center bg-cover"
                  />
                  <span>
                    <h3>{feature.title}</h3>
                    <p>{feature.subtitle}</p>
                  </span>
                </div>
              </div>
              <div className="w-[807px] h-full  pt-[60px] pl-[60px] grid grid-cols-2 gap-5  border-l-[1px] border-l-[var(--dark-15)]">
                {feature.grid.map((box, idx) => {
                  return (
                    <Card key={idx}>
                      <h4>{box.title}</h4>
                      <p>{box.text}</p>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Features;
