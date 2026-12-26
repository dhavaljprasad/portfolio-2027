"use client";
import { useRouter } from "next/navigation";

const navOptions = ["Experience", "Projects", "Blogs"];

export const AppHeader = () => {
  const router = useRouter();
  return (
    <div className="fixed z-100 w-full h-16 flex items-center justify-between px-16 backdrop-blur-3xl">
      <span className="text-2xl font-semibold cursor-default italic">
        Dhaval J Prasad
      </span>
      <nav aria-label="Main navigation" className="flex items-center gap-4">
        {navOptions.map((item, index) => (
          <span
            className="hover:underline transition cursor-pointer"
            key={index}
            onClick={() => router.push(item.toLowerCase())}
          >
            {item}
          </span>
        ))}
      </nav>
    </div>
  );
};
