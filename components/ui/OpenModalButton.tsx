"use client";

import { useModal } from "@/components/ui/ModalProvider";
import type { ModalId } from "@/lib/types";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type OpenModalButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  modal: Exclude<ModalId, null>;
  children?: ReactNode;
};

export function OpenModalButton({
  modal,
  children,
  className,
  type = "button",
  ...rest
}: OpenModalButtonProps) {
  const { open } = useModal();

  return (
    <button
      type={type}
      className={className}
      onClick={() => open(modal)}
      {...rest}
    >
      {children}
    </button>
  );
}
