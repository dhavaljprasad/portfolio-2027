"use client";
import { Marquee } from "../ui/marquee";

const brandsLogo = [
  "https://res.cloudinary.com/dli14hm5i/image/upload/v1798315476/Tomra_Logo_bi5tvq.png",
  "https://res.cloudinary.com/dli14hm5i/image/upload/v1798315476/FAO_Logo_aifi9s.png",
  "https://res.cloudinary.com/dli14hm5i/image/upload/v1798315475/Mercedes_Logo_govjng.png",
  "https://res.cloudinary.com/dli14hm5i/image/upload/v1798315475/T-Mobile_Logo_xtjcnx.png",
];

export const LandingBrandsSection = () => {
  return (
    <div className="w-full relative flex bg-foreground py-8">
      <Marquee pauseOnHover className="[--duration:20s] gap-16">
        {brandsLogo.map((item, index) => {
          return (
            <div
              key={index}
              className="flex h-12 w-36 shrink-0 items-center justify-center"
            >
              <img
                src={item}
                alt="Brand logo"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          );
        })}
      </Marquee>
      <div className="from-foreground pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"></div>
      <div className="from-foreground pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"></div>
    </div>
  );
};
