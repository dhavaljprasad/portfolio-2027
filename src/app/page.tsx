"use client";
import { AppFooter } from "@/components/app-footer";
import { AppHeader } from "@/components/app-header";
import { LandingBrandsSection } from "@/components/landing-page/brands-section";
import { LandingExperienceSection } from "@/components/landing-page/experience-section";
import { LandingHeroSection } from "@/components/landing-page/hero-section";
import { LandingWhoAmISection } from "@/components/landing-page/who-am-i-section";

export default function Home() {
  return (
    <div className="w-full h-full">
      <AppHeader />
      <LandingHeroSection />
      <LandingBrandsSection />
      <LandingExperienceSection />
      <LandingWhoAmISection />
      <AppFooter />
    </div>
  );
}
