import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import { ThemeProvider } from "@/hook/theme-provider";
import "./globals.css";
import { cn } from "@/lib/utils";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dhaval J Prasad",
  description: "Senior Product Engineer / Tech Lead",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", sourceSerif.variable)}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class">{children}</ThemeProvider>
      </body>
    </html>
  );
}
