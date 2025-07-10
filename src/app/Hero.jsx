import Mybtn from "@/components/Mybtn";
import { Arrow, ArrowYellow } from "@/components/Navbar";
import React from "react";

export default function Hero() {
  return (
    <div className="bg-[var(--dark-08)]">
      <div className="">
        <div className="">
          {/* hello */}
          <div className="w-screen flex items-center">
            <div className="w-3/5  h-[568px]">
              <div className="my-[100px] h-[240px] flex flex-col justify-between  pl-20">
                <span className="subtitle">
                  Your Journey to Tomorrow Begins Here
                </span>
                <h1 className="w-[717px]">
                  Explore the Frontiers of Artificial Intelligence
                </h1>
                <p className="w-[770px]">
                  Welcome to the epicenter of AI innovation. FutureTech AI News
                  is your passport to a world where machines think, learn, and
                  reshape the future. Join us on this visionary expedition into
                  the heart of AI.
                </p>
              </div>
              <div>
                <div className="pl-20 h-[128px] w-full flex items-center border-t-[1px] border-b-[1px] border-[var(--dark-15)]">
                  {[
                    { figure: "300+", text: "Resources available" },
                    { figure: "12k+", text: "Total Downloads" },
                    { figure: "10k+", text: "Active Users" },
                  ].map((item, idx) => {
                    return (
                      <div
                        key={idx}
                        className={`w-[247.67px] ${
                          item.figure != "300+"
                            ? "border-l-[1px] border-l-[var(--dark-15)]  pl-10"
                            : ""
                        } h-full flex flex-col justify-center items-start`}
                      >
                        <h3>{item.figure}</h3>
                        <p>{item.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="w-2/5   h-[568px] border-l-[1px] border-b-[1px] border-[var(--dark-15)] relative overflow-hidden flex justify-center items-end ">
              <div className="bg-gradient-to-br from-[#141414]/20 via-[#141414] to-[#141414]/100 absolute top-0 left-0 w-2/3 h-2/3 overflow-hidden z-10">
                <img
                  src="/Layer 1.png"
                  className="absolute top-[0px] left-[-70px] w-[500px] rotate-[15deg] opacity-60 pointer-events-none z-0"
                />
              </div>
              <div className="h-1/2 w-full bg-[var(--dark-08)] z-20 pb-10 pl-12 flex flex-col justify-between">
                <div className="w-[174px] h-[66px] flex justify-around items-center  rounded-[100px] bg-[var(--dark-10)] border-[1px] border-[var(--dark-15)]  space-x-[-14px] px-1">
                  <img
                    src="/Image (3).png"
                    className="w-[50px] h-[50px] object-cover object-center"
                  />
                  <img
                    src="/Image.png"
                    className="w-[50px] h-[50px] object-cover object-center"
                  />
                  <img
                    src="/Image (1).png"
                    className="w-[50px] h-[50px] object-cover object-center"
                  />
                  <img
                    src="/Image (2).png"
                    className="w-[50px] h-[50px] object-cover object-center"
                  />
                </div>
                <h5>Explore 1000+ resources</h5>
                <p>
                  Over 1,000 articles on emerging tech trends and breakthroughs.
                </p>
                <Mybtn
                  href={"/"}
                  className="text-[var(--gray-50)] px-[18px] py-[10px] w-[220px] text-center flex items-center gap-2 border-[1px] border-[var(--dark-20)]"
                >
                  <p>Explore Resources</p> <Arrow />
                </Mybtn>
              </div>
            </div>
            {/* <div className="max-w-[1440px] mx-auto flex items-center">
              <div className="w-[837px] h-[568px]">
                <div className="my-[100px] h-[240px] flex flex-col justify-between">
                  <span className="subtitle">
                    Your Journey to Tomorrow Begins Here
                  </span>
                  <h1 className="w-[717px]">
                    Explore the Frontiers of Artificial Intelligence
                  </h1>
                  <p className="w-[770px]">
                    Welcome to the epicenter of AI innovation. FutureTech AI
                    News is your passport to a world where machines think,
                    learn, and reshape the future. Join us on this visionary
                    expedition into the heart of AI.
                  </p>
                </div>
                <div className="h-[128px] w-full flex items-center border-t-[1px] border-b-[1px] border-[var(--gray-60)]">
                  {[
                    { figure: "300+", text: "Resources available" },
                    { figure: "12k+", text: "Total Downloads" },
                    { figure: "10k+", text: "Active Users" },
                  ].map((item, idx) => {
                    return (
                      <div
                        key={idx}
                        className={`w-[247.67px] pl-10 ${
                          item.figure != "300+"
                            ? "border-l-[1px] border-l-[var(--gray-50)]"
                            : ""
                        } h-full flex flex-col justify-center items-center`}
                      >
                        <h3>{item.figure}</h3>
                        <p>{item.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="w-[603px]  h-[568px] border-l-[1px] border-b-[1px] border-[var(--gray-60)] relative overflow-hidden flex justify-center items-end ">
                <div className="bg-gradient-to-br from-[#141414]/20 via-[#141414] to-[#141414]/100 absolute top-0 left-0 w-2/3 h-2/3 overflow-hidden z-10">
                  <img
                    src="/Layer 1.png"
                    className="absolute top-[0px] left-[-70px] w-[500px] rotate-[15deg] opacity-60 pointer-events-none z-0"
                  />
                </div>
                <div className="h-1/2 w-full bg-[var(--dark-08)] z-20 pb-10 pl-12 flex flex-col justify-between">
                  <div className="w-[174px] h-[66px] flex justify-around items-center  rounded-[100px] bg-[var(--dark-10)] border-[1px] border-[var(--dark-15)]  space-x-[-14px] px-1">
                    <img
                      src="/Image (3).png"
                      className="w-[50px] h-[50px] object-cover object-center"
                    />
                    <img
                      src="/Image.png"
                      className="w-[50px] h-[50px] object-cover object-center"
                    />
                    <img
                      src="/Image (1).png"
                      className="w-[50px] h-[50px] object-cover object-center"
                    />
                    <img
                      src="/Image (2).png"
                      className="w-[50px] h-[50px] object-cover object-center"
                    />
                  </div>
                  <h5>Explore 1000+ resources</h5>
                  <p>
                    Over 1,000 articles on emerging tech trends and
                    breakthroughs.
                  </p>
                  <Mybtn
                    href={"/"}
                    className="text-[var(--gray-50)] px-[18px] py-[10px] w-[220px] text-center flex items-center gap-2 border-[1px] border-[var(--dark-20)]"
                  >
                    <p>Explore Resources</p> <Arrow />
                  </Mybtn>
                </div>
              </div>
            </div> */}
          </div>
          <div className="max-w-[1440px] mx-auto flex items-center justify-between">
            {[
              {
                img: "/Icon (1).png",
                title: "Latest News Updates",
                text1: "Stay Current",
                text2: "Over 1,000 articles published monthly",
              },
              {
                img: "/Icon (2).png",
                title: "Expert Contributors",
                text1: "Trusted Insights",
                text2: "50+ renowned AI experts on our team",
              },
              {
                img: "/Icon (10).png",
                title: "Global Readership",
                text1: "Worldwide Impact",
                text2: "2 million monthly readers",
              },
            ].map((card, idx) => {
              return (
                <div
                  key={idx}
                  className={`w-[480px] h-[237px]  p-10 flex justify-between items-center ${
                    card.title != "Latest News Updates"
                      ? "border-l-[1px] border-l-[var(--dark-15)]"
                      : ""
                  } `}
                >
                  <div className="flex flex-col  gap-5 justify-between">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="w-[40px] h-[40px]"
                    />
                    <span>
                      <h5>{card.title}</h5>
                      <p>{card.text1}</p>
                    </span>
                    <p>{card.text2}</p>
                  </div>
                  <ArrowYellow />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
