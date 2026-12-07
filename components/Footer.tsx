import Link from "next/link";
import { site, ui } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="caption">{site.copyright}</p>
        <nav aria-label="Footer">
          <ul className="footer-nav">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                {site.linkedinLabel}
                <span className="sr-only"> {ui.newTab}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
