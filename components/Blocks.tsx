import Link from "next/link";
import type { Cta, Figure, WorkItem } from "@/content/site";

export function Arrow() {
  return (
    <svg className="arrow" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d="M3 9h11M10 4.5 14.5 9 10 13.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-link">
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}

export function PageHead({ headline, intro, kicker }: { headline: string; intro?: string; kicker?: string }) {
  return (
    <header className="page-head container">
      {kicker && <p className="kicker" data-reveal>{kicker}</p>}
      <h1 className="h1" data-reveal>{headline}</h1>
      {intro && <p className="lead" data-reveal>{intro}</p>}
    </header>
  );
}

export function Section({
  heading,
  intro,
  children,
  id,
}: {
  heading: string;
  intro?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="section container" aria-labelledby={id}>
      <div className="section__head" data-reveal>
        <h2 className="section__label" id={id}>{heading}</h2>
        {intro && <p className="section__intro">{intro}</p>}
      </div>
      <div className="section__body">{children}</div>
    </section>
  );
}

export function Figures({ items, label }: { items: Figure[]; label?: string }) {
  return (
    <section className="container figures" aria-label={label}>
      <dl className="figures__grid">
        {items.map((f) => (
          <div className="figure" key={f.label} data-reveal>
            <dt className="sr-only">{f.label}</dt>
            <dd>
              <span className="figure__value" aria-hidden="true">{f.value}</span>
              <span className="figure__label" aria-hidden="true">{f.label}</span>
              <span className="sr-only">{f.value}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function WorkList({ items }: { items: WorkItem[] }) {
  return (
    <ul className="work-list">
      {items.map((item) => (
        <li key={item.title} data-reveal>
          {item.slug ? (
            <Link href={`/work/${item.slug}/`} className="work-row work-row--link">
              <span className="work-row__title">{item.title}</span>
              <span className="work-row__meta">{item.meta}</span>
              <Arrow />
            </Link>
          ) : (
            <div className="work-row">
              <span className="work-row__title">{item.title}</span>
              <span className="work-row__meta">{item.meta}</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Statement({ statement, text, link }: { statement: string; text?: string; link?: { label: string; href: string } }) {
  return (
    <div className="statement" data-reveal>
      <p className="h2 statement__big">{statement}</p>
      {text && <p className="body statement__text">{text}</p>}
      {link && <TextLink href={link.href}>{link.label}</TextLink>}
    </div>
  );
}

export function ClosingCta({ cta }: { cta: Cta }) {
  return (
    <section className="cta container" aria-label={cta.heading}>
      <div className="cta__inner" data-reveal>
        <h2 className="h2">{cta.heading}</h2>
        <Link href={cta.link.href} className="button">
          <span>{cta.link.label}</span>
          <Arrow />
        </Link>
      </div>
    </section>
  );
}
