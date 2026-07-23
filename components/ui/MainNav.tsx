import { NAV_ITEMS } from "@/lib/site-data";

type MainNavProps = {
  onNavigate?: () => void;
};

export function MainNav({ onNavigate }: MainNavProps) {
  return (
    <div className="main-nav">
      <div className="main-nav__nav">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.href} className="js-nav-to-anchor">
              <a href={item.href} onClick={onNavigate}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
