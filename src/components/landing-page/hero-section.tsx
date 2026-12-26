"use client";
import { useThemeToggle } from "@/hook/theme-provider";
import { TextAnimate } from "../ui/text-animate";

const heroImage = {
  defaultTheme:
    "https://res.cloudinary.com/dli14hm5i/image/upload/v1798310835/me-colored_l9uzrk.png",
  darkTheme:
    "https://res.cloudinary.com/dli14hm5i/image/upload/v1798312282/Confident_Santa_Portrait_Cutout_1_v3jctr.png",
};

export const LandingHeroSection = () => {
  const { theme, toggleTheme } = useThemeToggle();

  return (
    <div className="w-full h-screen flex flex-col items-center justify-start relative overflow-hidden">
      <img
        src={theme == "light" ? heroImage.defaultTheme : heroImage.darkTheme}
        onClick={() => toggleTheme()}
        className="absolute grayscale bottom-0 z-10 transition duration-300 hover:grayscale-0 hover:scale-[1.0125]"
      />
      <div className="absolute left-1/2 top-0 aspect-square w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent blur-3xl"></div>
      <div className="absolute left-1/2 top-0 aspect-square w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-background blur-3xl"></div>
      <div className="flex flex-col items-center justify-center gap-4 mt-42">
        <TextAnimate
          className="italic text-2xl"
          animation="blurInUp"
          by="character"
          once
        >
          Hi, I'm Dhaval
        </TextAnimate>
        <TextAnimate
          delay={0.3}
          className="font-semibold text-8xl"
          animation="blurInUp"
          by="character"
          once
        >
          Senior Product Engineer
        </TextAnimate>
      </div>
      <div className="flex items-center justify-center gap-128 mt-48 z-1000 px-16">
        <span className="text-text-secondary text-2xl text-right">
          building AI‑powered tools that feel simple, useful, and deeply aligned
          with how people actually work
        </span>
        <span className="text-text-secondary text-2xl text-left">
          turning complex systems into intuitive experiences that deliver
          measurable user and business value
        </span>
      </div>
    </div>
  );
};
