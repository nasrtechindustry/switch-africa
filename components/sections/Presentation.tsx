"use client";

import { VLines } from "@/components/ui/VLines";
import { PRESENTATION } from "@/lib/site-data";

export function Presentation() {
  return (
    <div className="presentation">
      <div
        className="presentation__section full-contain light-bg"
        style={{ backgroundImage: `url('${PRESENTATION.background}')` }}
      >
        <VLines />
        <div className="presentation__inner contain">
          <h2 className="presentation__title title-general title-general--colors">
            {PRESENTATION.title} <strong>{PRESENTATION.titleStrong}</strong>
          </h2>
          <div className="presentation__body">
            <div
              style={{ backgroundImage: `url('${PRESENTATION.preview}')` }}
              className="presentation__video-preview"
            />
            <div className="presentation__text text-general">
              {PRESENTATION.text}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
