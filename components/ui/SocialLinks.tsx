import type { SocialLink } from "@/lib/types";

type SocialLinksProps = {
  links: SocialLink[];
  variant?: "default" | "footer";
};

export function SocialLinks({ links, variant = "default" }: SocialLinksProps) {
  return (
    <div
      className={
        variant === "footer"
          ? "social-links social-links--footer"
          : "social-links"
      }
    >
      <div className="social-links__items">
        {links.map((link) => (
          <a
            key={`${link.platform}-${link.href}`}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={`social-links__item social-links__item--${link.platform}`}
          >
            <i className={link.icon} />
          </a>
        ))}
      </div>
    </div>
  );
}
