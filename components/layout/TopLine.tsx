"use client";

import { Contacts } from "@/components/ui/Contacts";
import { Logo } from "@/components/ui/Logo";
import { MainNav } from "@/components/ui/MainNav";
import { OpenModalButton } from "@/components/ui/OpenModalButton";
import { useEffect, useState } from "react";

const FIXED_AFTER = 150;

export function TopLine() {
  const [fixed, setFixed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setFixed(window.scrollY > FIXED_AFTER);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`top-line fixed-panel${fixed ? " fixed" : ""}`}>
      <div className="top-line__section">
        <div className="top-line__inner">
          <div className="top-line__left">
            <Logo />
            <Contacts />
          </div>
          <div className="top-line__right">
            <OpenModalButton
              modal="mobile_panel"
              className="top-line__btn-burger btn-general js-btn-burger"
            >
              <i className="fas fa-bars" />
            </OpenModalButton>
            <MainNav />
            <OpenModalButton modal="call_back_form" className="btn-general">
              Contact
            </OpenModalButton>
          </div>
        </div>
      </div>
    </div>
  );
}
