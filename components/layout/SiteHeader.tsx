"use client";

import { HeroSlider } from "@/components/sections/HeroSlider";
import { TopLine } from "@/components/layout/TopLine";
import { VLines } from "@/components/ui/VLines";

export function SiteHeader() {
  return (
    <header id="home" className="app-header">
      <div className="app-header__section full-contain light-bg">
        <VLines />
        <div className="app-header__inner contain">
          <TopLine />
        </div>
        <div className="first-screen">
          <HeroSlider />
        </div>
      </div>
    </header>
  );
}
