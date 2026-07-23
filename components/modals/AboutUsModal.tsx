"use client";

import { OpenModalButton } from "@/components/ui/OpenModalButton";
import { useModal } from "@/components/ui/ModalProvider";
import { ABOUT } from "@/lib/site-data";
import Image from "next/image";

export function AboutUsModal() {
  const { active, close } = useModal();
  if (active !== "about_us") return null;

  return (
    <div
      className="popup-about-us remodal remodal-is-opened"
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        className="remodal-close"
        aria-label="Close"
        onClick={close}
      />
      <div className="popup-about-us__section">
        <div className="popup-about-us__items">
          <div className="popup-about-us__item">
            <div className="popup-about-us__content">
              <h2 className="popup-about-us__title title-general">
                {ABOUT.title} <strong>{ABOUT.titleStrong}</strong>
              </h2>
              <div className="popup-about-us__text text-general">
                {ABOUT.text} {ABOUT.popupExtraText}
              </div>
            </div>
            <div className="popup-about-us__pic">
              <div className="popup-about-us__img">
                <Image src={ABOUT.image} alt="" width={520} height={620} />
              </div>
            </div>
          </div>
          <div className="popup-about-us__item">
            <div className="popup-about-us__content">
              <div className="popup-about-us__text text-general">
                {ABOUT.popupExtraText}
              </div>
            </div>
            <div className="popup-about-us__pic">
              <div className="popup-about-us__img">
                <Image
                  src={ABOUT.popupExtraImage}
                  alt=""
                  width={520}
                  height={620}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="popup-about-us__bottom">
          <OpenModalButton
            modal="call_back_form_free"
            className="popup-about-us__btn-consultation btn-general"
          >
            Contact Us
          </OpenModalButton>
        </div>
      </div>
      <button
        type="button"
        className="sa-overlay"
        aria-label="Close"
        onClick={close}
      />
    </div>
  );
}
