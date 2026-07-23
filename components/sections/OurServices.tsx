"use client";

import { OpenModalButton } from "@/components/ui/OpenModalButton";
import { ReadMoreLink } from "@/components/ui/ReadMoreLink";
import { VLines } from "@/components/ui/VLines";
import { EXTRA_SERVICES, SERVICES, SERVICES_INTRO } from "@/lib/site-data";
import Image from "next/image";

export function OurServices() {
  return (
    <div id="services" className="our-services">
      <div className="our-services__section full-contain">
        <VLines colored />
        <div className="our-services__inner contain">
          <h2 className="our-services__title title-general">
            {SERVICES_INTRO.title} <strong>{SERVICES_INTRO.titleStrong}</strong>
          </h2>
          <p className="text-general sa-section-lead">
            {SERVICES_INTRO.subtitle}
          </p>
          <div className="our-services__items">
            {SERVICES.map((service) => (
              <div key={service.id} className="our-services__item our-item">
                <div className="our-services__body">
                  <div className="our-services__img">
                    <Image
                      src={service.image}
                      alt={service.name}
                      width={480}
                      height={360}
                    />
                  </div>
                  <div className="our-services__content">
                    <div className="our-services__name our-name">
                      {service.name}
                    </div>
                    <div className="our-services__text text-general">
                      {service.summary}
                    </div>
                    <ul className="sa-feature-list">
                      {service.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <div className="our-text-more">{service.more}</div>
                    <div className="our-text-more-additional">
                      {service.moreAdditional}
                    </div>
                    <ReadMoreLink
                      className="our-services__more js-more-info"
                      detail={{
                        title: service.name,
                        image: service.image,
                        more: `${service.more}\n\n${service.features.join(" · ")}`,
                        moreAdditional: service.moreAdditional,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h3
            className="title-general"
            style={{ marginTop: "3rem", marginBottom: "1.5rem" }}
          >
            Additional <strong>Services</strong>
          </h3>
          <div className="sa-info-cards">
            {EXTRA_SERVICES.map((item) => (
              <div key={item.id} className="sa-info-card">
                <div className="sa-info-card__body">
                  <div className="sa-info-card__title">{item.name}</div>
                  <p className="sa-info-card__text">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="our-services__bot">
            <OpenModalButton
              modal="call_back_form_free"
              className="our-services__btn-consultation btn-general"
            >
              Contact Us
            </OpenModalButton>
          </div>
        </div>
      </div>
    </div>
  );
}
