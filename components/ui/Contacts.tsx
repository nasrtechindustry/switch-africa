import { SITE } from "@/lib/site-data";

export function Contacts() {
  return (
    <div className="contacts">
      <a href={SITE.phoneHref} className="contacts__phone">
        {SITE.phoneDisplay}
      </a>
    </div>
  );
}
