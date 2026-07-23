"use client";

import { CallBackForm } from "@/components/ui/CallBackForm";
import { useModal } from "@/components/ui/ModalProvider";
import Image from "next/image";
import { useState } from "react";

type FormModalProps = {
  id: "call_back_form" | "call_back_form_free";
  title: string;
  titleStrong: string;
  free?: boolean;
};

export function FormModal({
  id,
  title,
  titleStrong,
  free = false,
}: FormModalProps) {
  const { active, close } = useModal();
  const [success, setSuccess] = useState(false);
  const isOpen = active === id;

  if (!isOpen) return null;

  return (
    <div
      className={`popup-form remodal remodal-is-opened${free ? " popup-form--free" : ""}`}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        className="remodal-close"
        aria-label="Close"
        onClick={() => {
          setSuccess(false);
          close();
        }}
      />
      {!success ? (
        <div className="popup-form__section">
          <h2 className="popup-form__title title-general">
            {title} <strong>{titleStrong}</strong>
          </h2>
          <CallBackForm onSuccess={() => setSuccess(true)} />
        </div>
      ) : (
        <div className="popup-success">
          <div className="popup-success__section">
            <div className="popup-success__icon">
              <Image
                src="/img/success-icon.png"
                alt=""
                width={64}
                height={64}
              />
            </div>
            <div className="popup-success__desc">
              <span>
                Your request has been
                <br />
                successfully accepted.
              </span>
              <strong>We will contact You!</strong>
            </div>
          </div>
        </div>
      )}
      <button type="button" className="sa-overlay" aria-label="Close" onClick={close} />
    </div>
  );
}
