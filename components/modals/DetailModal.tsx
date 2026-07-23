"use client";

import { OpenModalButton } from "@/components/ui/OpenModalButton";
import { useModal } from "@/components/ui/ModalProvider";
import Image from "next/image";

export function DetailModal() {
  const { active, detail, close } = useModal();
  if (active !== "our_blog" || !detail) return null;

  return (
    <div
      className="popup-our-blog remodal remodal-is-opened"
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        className="remodal-close"
        aria-label="Close"
        onClick={close}
      />
      <div className="popup-our-blog__section">
        <div className="popup-our-blog__items">
          <div className="popup-our-blog__item">
            <div className="popup-our-blog__pic">
              <div className="popup-our-blog__img">
                <div
                  className="style-img-bg js-img"
                  style={{ backgroundImage: `url('${detail.image}')` }}
                />
                <Image
                  src={detail.image}
                  alt=""
                  width={640}
                  height={480}
                  className="sa-detail-image"
                />
              </div>
            </div>
            <div className="popup-our-blog__content">
              <h2 className="popup-our-blog__title title-general js-title">
                {detail.title}
              </h2>
              <div className="popup-our-blog__text text-general js-more-text">
                {detail.more}
              </div>
            </div>
          </div>
          <div className="popup-our-blog__item">
            <div className="popup-our-blog__text text-general js-more-additional-text">
              {detail.moreAdditional}
            </div>
          </div>
        </div>
        <div className="popup-our-blog__bottom">
          <OpenModalButton
            modal="call_back_form_free"
            className="popup-our-blog__btn-consultation btn-general"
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
