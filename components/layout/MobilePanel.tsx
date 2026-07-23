"use client";

import { Contacts } from "@/components/ui/Contacts";
import { Logo } from "@/components/ui/Logo";
import { MainNav } from "@/components/ui/MainNav";
import { OpenModalButton } from "@/components/ui/OpenModalButton";
import { useModal } from "@/components/ui/ModalProvider";

export function MobilePanel() {
  const { active, close } = useModal();
  const isOpen = active === "mobile_panel";

  return (
    <div className={`mobile-panel${isOpen ? " is-open" : ""}`}>
      <div className="mobile-panel__section">
        <Logo />
        <OpenModalButton
          modal="mobile_panel"
          className="mobile-panel__btn-burger btn-general js-btn-burger"
          type="button"
        >
          <i className="fas fa-bars" />
        </OpenModalButton>
        <div
          className={`mobile-panel__inner remodal${isOpen ? " remodal-is-opened" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-hidden={!isOpen}
        >
          <button
            type="button"
            className="remodal-close"
            aria-label="Close menu"
            onClick={close}
          />
          <div className="mobile-panel__content">
            <Logo />
            <MainNav onNavigate={close} />
            <Contacts />
            <OpenModalButton modal="call_back_form" className="btn-general">
              Contact
            </OpenModalButton>
          </div>
        </div>
      </div>
      {isOpen ? (
        <button
          type="button"
          className="sa-overlay"
          aria-label="Close menu"
          onClick={close}
        />
      ) : null}
    </div>
  );
}
