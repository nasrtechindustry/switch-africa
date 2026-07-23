"use client";

import { CallBackForm } from "@/components/ui/CallBackForm";
import { VLines } from "@/components/ui/VLines";
import { CONTACT, SITE } from "@/lib/site-data";
import Image from "next/image";

export function ContactFormSection() {
  return (
    <div id="contact" className="contact-form">
      <div className="contact-form__section">
        <VLines colored />
        <div className="contact-form__inner contain">
          <div className="contact-form__pic">
            <div className="contact-form__img">
              <Image
                src="/img/Form.jpg"
                alt="Contact Switch-Afrika"
                width={560}
                height={680}
              />
            </div>
          </div>
          <div className="contact-form__container-form">
            <h2 className="contact-form__title title-general">
              {CONTACT.title} <strong>{CONTACT.titleStrong}</strong>
            </h2>
            <p className="text-general" style={{ marginBottom: "1.5rem" }}>
              {CONTACT.subtitle}
            </p>
            <div className="sa-contact-meta text-general">
              <p>
                <strong>{CONTACT.visitLabel}</strong>
                <br />
                {SITE.address.split("\n").map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
              <p>
                <strong>{CONTACT.callLabel}</strong>
                <br />
                <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              </p>
              <p>
                <strong>{CONTACT.emailLabel}</strong>
                <br />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
            </div>
            <h3 className="title-general" style={{ fontSize: "1.25rem" }}>
              {CONTACT.formTitle}
            </h3>
            <CallBackForm />
          </div>
        </div>
      </div>
    </div>
  );
}
