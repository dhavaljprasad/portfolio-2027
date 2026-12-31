"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { FaGithubSquare, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaSquareXTwitter, FaSquarePinterest } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";

const myPhotos = [
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737125/20221119_143500_yojhjh.jpg",
    memory: "A crisp evening post covid in 2021",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737125/20230204_170401_0_xhv5ck.jpg",
    memory: "All suited up with arms wide open in school's farewell party",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737125/20250111_192618_u3lvzt.jpg",
    memory:
      "Loud music, glowing yellow stage lights, and pure SAARANG madness in first year of clg",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737125/20250118_220353_tdsanq.jpg",
    memory: "Quick late-night elevator check—hoodie up, heading to AI4B Labs",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737125/20250202_152708_spemjm.jpg",
    memory: "Bright yellow kurta, Swarasati pooja, bringing good vibes.",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737125/20250225_184320_qbkohq.jpg",
    memory: "Deep in the grind at library, pulling all-nighter before an exam",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737126/20250318_184951_xa9opo.jpg",
    memory: "Sitting in SAC catching a real, unfiltered laugh",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737126/20250326_225812_jbob83.jpg",
    memory: "Inception moment in Admin building",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737127/20250406_223832_l953fp.jpg",
    memory: "Sleeping in Library > Sleeping in Hostel",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737126/20250723_210724_ei4ivn.jpg",
    memory:
      "Made a chill orange friend who knew exactly how to pose for the camera",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737126/20251010_150640_zwilco.jpg",
    memory: "I love bikes and beard",
  },
  {
    image:
      "https://res.cloudinary.com/dli14hm5i/image/upload/v1798737126/WhatsApp_Image_2026-12-31_at_22.35.37_ok8ppb.jpg",
    memory: "Watching Ramayana at state's biggest IMAX",
  },
];

const mySocials = [
  {
    icon: FaGithubSquare,
    url: "https://github.com/dhavaljprasad",
  },
  {
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/dhavaljprasad",
  },
  {
    icon: FaSquareXTwitter,
    url: "https://x.com/dhavaljprasad",
  },
  {
    icon: FaInstagram,
    url: "https://www.instagram.com/dhavaljprasad",
  },
  {
    icon: FaSquarePinterest,
    url: "https://in.pinterest.com/dhavaljprasad",
  },
  {
    icon: HiOutlineMail,
    url: "mailto:dhavaljprasad@gmail.com",
  },
];

export const LandingWhoAmISection = () => {
  return (
    <div className="w-full flex flex-col items-center gap-8 px-16 py-8">
      <h1 className="text-2xl font-semibold">Who am I?</h1>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div className="w-full min-w-0 flex items-center justify-center">
          <Carousel className="w-3/4" opts={{ loop: true }}>
            <CarouselContent>
              {myPhotos.map((item, index) => (
                <CarouselItem key={index}>
                  <div className="w-auto h-auto flex flex-col item-center justify-center">
                    <img src={item.image} className="w-full aspect-[4/3]" />
                    <div className="p-2 bg-foreground flex items-center justify-center">
                      <span className="text-xs font-light">{item.memory}</span>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        <div className="w-full min-w-0 flex flex-col gap-4">
          <p className="text-text text-sm">
            <span className="font-semibold">Senior Product Engineer (L5)</span>{" "}
            building production-grade web platforms, AI-powered products, and
            scalable distributed systems. I lead engineering delivery and
            partner with clients to turn requirements into roadmaps, specs, and
            shipped features. Experienced in Next.js, React, FastAPI, and
            distributed backend architectures, with a focus on clean UI,
            performance, and real products—from GenAI agents and RAG systems to
            data-heavy dashboards and automation pipelines.
          </p>
          <p className="text-text text-sm">
            Outside of engineering, I’m far from a one-dimensional tech nerd. I
            follow football, F1, and cinema closely, and I’ve always been driven
            by going all-in on a craft just to see how far I can take it—whether
            that meant landing on a newspaper front page playing the tabla at
            six, winning a district gold medal in art, representing my school up
            to the state level in football, claiming a U-16 athletics
            championship, or earning national and international gold medals for
            filmmaking. It’s been a fun ride; these days, I’m channeling that
            same discipline inward, leaning into spirituality and striving to
            shape my character in the mould of Sri Ram
          </p>
          <div className="w-full flex items-center justify-start gap-4">
            {mySocials.map((item, index) => {
              return (
                <item.icon
                  key={index}
                  className="text-2xl cursor-pointer hover:text-accent transition-colors duration-200"
                  onClick={() => {
                    if (item.url.startsWith("mailto:")) {
                      window.location.href = item.url;
                      return;
                    }

                    window.open(item.url, "_blank", "noopener,noreferrer");
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
