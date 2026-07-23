"use client";

import { OpenModalButton } from "@/components/ui/OpenModalButton";
import { VLines } from "@/components/ui/VLines";
import { ABOUT } from "@/lib/site-data";
import Image from "next/image";

export function AboutUs() {
  return (
    <div id="about" className="about-us">
      <div className="about-us__section">
        <VLines colored />
        <div className="about-us__inner contain">
          <div className="about-us__content">
            <h2 className="about-us__title title-general">
              {ABOUT.title} <strong>{ABOUT.titleStrong}</strong>
            </h2>
            <div className="about-us__text text-general">{ABOUT.text}</div>
            <OpenModalButton
              modal="about_us"
              className="about-us__btn-more btn-general"
            >
              Learn More About Us
            </OpenModalButton>
          </div>
          <div className="about-us__pic">
            <div className="about-us__img">
              <Image
                src={ABOUT.image}
                alt="About Switch-Afrika"
                width={640}
                height={720}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
