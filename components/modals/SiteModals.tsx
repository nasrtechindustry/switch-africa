"use client";

import { AboutUsModal } from "@/components/modals/AboutUsModal";
import { DetailModal } from "@/components/modals/DetailModal";
import { FormModal } from "@/components/modals/FormModal";

export function SiteModals() {
  return (
    <>
      <FormModal id="call_back_form" title="Get in" titleStrong="Touch" />
      <FormModal
        id="call_back_form_free"
        title="Contact"
        titleStrong="Us"
        free
      />
      <AboutUsModal />
      <DetailModal />
    </>
  );
}
