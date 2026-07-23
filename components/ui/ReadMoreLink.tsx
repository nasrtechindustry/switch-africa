"use client";

import { useModal } from "@/components/ui/ModalProvider";
import type { DetailContent } from "@/lib/types";
import type { MouseEvent, ReactNode } from "react";

type ReadMoreLinkProps = {
  className?: string;
  detail: DetailContent;
  children?: ReactNode;
};

export function ReadMoreLink({
  className,
  detail,
  children = "Read More",
}: ReadMoreLinkProps) {
  const { open } = useModal();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    open("our_blog", detail);
  }

  return (
    <a className={className} href="#" onClick={handleClick}>
      {children}
    </a>
  );
}
