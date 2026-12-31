"use client";

import { useThemeToggle } from "@/hook/theme-provider";
import AuroraShader from "./lightswind/aurora-shader";
import { Dither } from "./ui/dither";

const ACCENT_AURORA = {
  light: {
    colorStops: ["#d4ffaa", "#6cf800", "#2a6000"],
    skyColors: ["#6cf800", "#e6ffcc"] as [string, string],
  },
  dark: {
    colorStops: ["#4f0612", "#c8102e", "#ffd6dc"],
    skyColors: ["#8f0b20", "#260309"] as [string, string],
  },
};

const FOREGROUND_AURORA = {
  light: {
    colorStops: ["#bdbdbd", "#e8e8e8", "#8f8f8f"],
    skyColors: ["#f0f0f0", "#fafafa"] as [string, string],
  },
  dark: {
    colorStops: ["#2e2e2e", "#595959", "#a3a3a3"],
    skyColors: ["#1f1f1f", "#0d0d0d"] as [string, string],
  },
};

export const AppFooter = () => {
  const { theme } = useThemeToggle();
  const mode = theme === "light" ? "light" : "dark";
  const accentAurora = ACCENT_AURORA[mode];
  const foregroundAurora = FOREGROUND_AURORA[mode];

  return (
    <div className="relative w-full h-[90%] px-16 py-4 flex flex-col items-center justify-between gap-4">
      {/* Background  */}
      <Dither
        pattern="horizon"
        colors={[
          "var(--dither-low)",
          "var(--dither-mid)",
          "var(--dither-high)",
        ]}
        className="-z-10 [--dither-high:#2a6000] [--dither-low:#d4ffaa] [--dither-mid:#6cf800] dark:[--dither-high:#ffd6dc] dark:[--dither-low:#4f0612] dark:[--dither-mid:#c8102e]"
      />

      <div className="w-full flex items-center justify-center gap-4">
        <div className="flex flex-col items-start justify-center gap-2">
          <h1 className="text-semibold text-text text-4xl">
            Let's build something that solves problem of at least 10 people
            who'll pay for it
          </h1>
          <span className="text-text text-sm">
            Skip the slow email threads. Grab 15 minutes on my calendar or ping
            me straight on Telegram.
          </span>
        </div>
        {/* rechout boxes */}
        <div className="flex items-center justify-center gap-4">
          <div
            className="relative overflow-hidden h-64 w-64 rounded-sm bg-accent p-4 cursor-pointer transition-transform duration-200 hover:-translate-y-1 flex flex-col items-start justify-end gap-2"
            aria-label="Schedule a call on Calendar"
            onClick={() =>
              window.open(
                "https://cal.com/dhavaljprasad/quick-call",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            <AuroraShader
              colorStops={accentAurora.colorStops}
              skyColors={accentAurora.skyColors}
              amplitude={0.85}
              blend={0.6}
              speed={0.8}
            />
            <span className="relative z-10 pointer-events-none font-semibold text-xl">
              Book a 15-min call
            </span>
            <span className="relative z-10 pointer-events-none text-xs">
              Architecture, Product, Founding or Lead Roles
            </span>
          </div>
          <div
            className="relative overflow-hidden h-64 w-64 rounded-sm bg-foreground p-4 cursor-pointer transition-transform duration-200 hover:-translate-y-1 flex flex-col items-start justify-end gap-2"
            onClick={() => {
              window.open(
                "https://t.me/dhavaljprasad",
                "_blank",
                "noopener,noreferrer",
              );
            }}
          >
            <AuroraShader
              colorStops={foregroundAurora.colorStops}
              skyColors={foregroundAurora.skyColors}
              amplitude={0.85}
              blend={0.6}
              speed={0.8}
            />
            <span className="relative z-10 pointer-events-none font-semibold text-xl">
              Direct ping me
            </span>
            <span className="relative z-10 pointer-events-none text-xs">
              Usually reply within 6 hours
            </span>
          </div>
        </div>
      </div>
      <hr className="w-full bg-accent" />
      <div className="w-full overflow-hidden flex items-center justify-center py-4">
        <h1
          aria-label="DHAVAL J PRASAD"
          className="flex w-full items-center justify-between whitespace-nowrap text-[clamp(1rem,8vw,8rem)] font-bold "
        >
          {Array.from("DHAVAL J PRASAD").map((character, index) => (
            <span key={index} aria-hidden="true">
              {character === " " ? "\u00a0" : character}
            </span>
          ))}
        </h1>
      </div>
      <hr className="w-full bg-accent" />
      <div className="w-full flex items-center justify-between">
        <span className="text-text text-sm">© Dhaval J Prasad</span>
        <div className="flex items-center justify-center gap-2">
          <span className="text-text text-sm">AYODHYA, IN</span>
          {/* vertical line in accent color */}
          <span className="h-4 w-px bg-accent" aria-hidden="true" />
          <span className="text-text text-sm">
            {new Intl.DateTimeFormat("en-IN", {
              timeZone: "Asia/Kolkata",
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }).format(new Date())}{" "}
            IST
          </span>
        </div>
      </div>
    </div>
  );
};
