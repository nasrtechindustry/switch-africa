"use client";

import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { VLines } from "@/components/ui/VLines";
import { FOOTER_SOCIALS, NAV_ITEMS, SITE } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="app-footer">
      <div
        className="app-footer__section full-contain light-bg"
        style={{ backgroundImage: "url('/img/background/footer-bg.jpg')" }}
      >
        <VLines />
        <div className="app-footer__inner contain">
          <div className="app-footer__head">
            <Logo />
          </div>
          <div className="app-footer__items">
            <div className="app-footer__item">
              <div className="app-footer__body">
                <h3 className="app-footer__title">{SITE.name}</h3>
                <div className="app-footer__content">
                  <div className="app-footer__text text-general">
                    {SITE.footerBlurb}
                  </div>
                  <SocialLinks links={FOOTER_SOCIALS} variant="footer" />
                </div>
              </div>
            </div>

            <div className="app-footer__item">
              <div className="app-footer__body">
                <h3 className="app-footer__title">Explore</h3>
                <div className="app-footer__content">
                  <ul className="sa-footer-nav">
                    {NAV_ITEMS.map((item) => (
                      <li key={item.href}>
                        <a href={item.href}>{item.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="app-footer__item">
              <div className="app-footer__body">
                <h3 className="app-footer__title">Contacts</h3>
                <div className="app-footer__content">
                  <div className="app-footer__contact-phone">
                    {SITE.footerPhones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="app-footer__phone"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                  <div className="app-footer__contact-address">
                    <span className="app-footer__address-pos">
                      {SITE.address.split("\n").map((line) => (
                        <span key={line}>
                          {line}
                          <br />
                        </span>
                      ))}
                    </span>
                  </div>
                  <div className="app-footer__contact-mail">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="app-footer__mail"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="legal-info full-contain">
        <span className="legal-info__copy">{SITE.copyright}</span>
      </div>
    </footer>
  );
}
