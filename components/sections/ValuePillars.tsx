"use client";

import { VLines } from "@/components/ui/VLines";
import { VALUE_PILLARS } from "@/lib/site-data";

export function ValuePillars() {
  return (
    <div className="our-advantages">
      <div className="our-advantages__section">
        <VLines colored />
        <div className="our-advantages__inner contain">
          <h2 className="our-advantages__title title-general">
            Why <strong>Choose Us</strong>
          </h2>
          <div className="sa-info-cards sa-info-cards--pillars">
            {VALUE_PILLARS.map((pillar) => (
              <div key={pillar.title} className="sa-info-card">
                <div className="sa-info-card__body">
                  <div className="sa-info-card__title">{pillar.title}</div>
                  <p className="sa-info-card__text">{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
