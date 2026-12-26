"use client";

const experienceData = [
  {
    role: "Senior Product Engineer",
    location: "Remote",
    employment: "Full-Time",
    domain: "wysbryx.com",
    duration: "Sep'26 - Present",
    description:
      "Senior Product Engineer at an early‑stage startup, leading a small team building an AI‑first platform for banks and financial institutions to verify applicants and make smarter lending decisions. I own end‑to‑end delivery, from client requirements and product roadmap to system architecture, team coordination, and hands‑on full‑stack development with Next.js, NestJS, Drizzle ORM, Postgres, OpenAI, and Google Gemini, while also handling DevOps and system design for reliable, scalable deployments.",
  },
  {
    role: "AI Product Engineer",
    location: "Remote",
    employment: "Full-Time",
    domain: "moonkind.com",
    duration: "Sep'25 - May'26",
    description:
      "Built a content platform end‑to‑end with a minimalist UI, Clerk auth, Cashfree payments, and PostHog analytics. Led 0→1 delivery of Character Messenger, orchestrating OpenAI LLM workflows and RAG‑based memory with Pinecone and MongoDB. Scaled AI storytelling infrastructure (Quillo Club), owning most UI/UX and key modules while architecting backends with LangGraph, OpenAI, and Replicate, and shipping 20+ APIs with Cashfree monetization. Engineered the Trailer Reels pipeline using Replicate, OpenCV, and OpenAI for automated AI video and smart cropping.",
  },
  {
    role: "Software Engineer",
    location: "On-Site",
    employment: "Full-Time",
    domain: "ai4bharat.iitm.ac.in",
    duration: "Jan'25 - Aug'26",
    description:
      "Migrated two ~20M‑row Postgres tables to a new schema with zero downtime and refactored related APIs for better performance. Optimized heavy Django computations and queries to fix critical User Analytics API bottlenecks. Refactored frontend code across multiple projects for speed and maintainability, adding responsive designs. Built CI/CD pipelines with GitHub Actions, Playwright, Locust, and Django tests, and wrote company‑wide docs to standardize the setup.",
  },
  {
    role: "Software Engineer",
    location: "Remote",
    employment: "Full-Time",
    domain: "rhombuz.io",
    duration: "Jul'23 - Dec'24",
    description:
      "Led a T‑Mobile (USA) project to parse Swagger files on the frontend and build a UI for testing APIs with offline dummy responses and JSON exports. Developed a cross‑platform React Native recycling app for Tomra (USA) using barcode scanning. Contributed full‑stack to data‑intensive systems for Mercedes Global and Infosys, optimizing backend computations and enabling dynamic PDF generation. Built a monitoring and prediction system for FAO (USA) to manage agricultural donations in the Middle East. Created data widgets and backend APIs for T‑Mobile, a reusable component library for company‑wide use, and custom D3/Chart.js dashboards for AlphaMatricX.",
  },
];

export const LandingExperienceSection = () => {
  return (
    <div className="relative w-full h-screen px-16 flex flex-col items-center justify-start gap-8">
      <h1 className="text-2xl font-semibold pt-8">Experience</h1>
      <div className="w-[80%] flex flex-col">
        {experienceData.map((item, index) => {
          return (
            <div key={index} className="relative flex gap-4">
              <div className="relative hidden w-8 shrink-0 md:block">
                {index < experienceData.length - 1 && (
                  <div className="absolute left-1/2 top-[30px] bottom-[-30px] w-2 -translate-x-1/2 bg-foreground" />
                )}
                <div
                  className={`absolute left-1/2 top-[22px] z-10 h-4 w-4 -translate-x-1/2 rounded-full ${
                    index === 0 ? "bg-accent" : "bg-logo"
                  }`}
                />
              </div>
              <div className="flex w-full flex-col gap-2 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <div className="flex gap-2 items-end">
                      <span className="text-xl font-semibold">{item.role}</span>
                      <span>•</span>
                      <span
                        className="cursor-pointer text-sm font-light hover:underline hover:text-accent transition-colors duration-200"
                        onClick={() =>
                          window.open(
                            `https://${item.domain}`,
                            "_blank",
                            "noopener,noreferrer",
                          )
                        }
                      >
                        {item.domain}
                      </span>
                    </div>
                    <span className="text-sm font-light">
                      {item.location}, {item.employment}
                    </span>
                  </div>
                  <span className="text-sm font-light">{item.duration}</span>
                </div>
                <p className="text-sm">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
