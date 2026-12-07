import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Section } from "@/components/Blocks";
import { caseStudies, caseStudyLabels as L } from "@/content/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  return study ? { title: study.headline } : {};
}

/** One template for every case study. A section shows only if it has content. */
export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();
  const s = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article>
      <header className="case-head container">
        <Link href="/work/" className="back-link">
          <Arrow />
          <span>{L.back}</span>
        </Link>
        <h1 className="h1" data-reveal>{s.headline}</h1>
        <p className="meta-line" data-reveal>
          <span>{s.brand}</span>
          <span>{s.role}</span>
          <span>{s.years}</span>
        </p>
      </header>

      {s.situation && (
        <Section heading={L.situation} id="situation">
          <p className="case-text" data-reveal>{s.situation}</p>
        </Section>
      )}

      {s.myRole && (
        <Section heading={L.myRole} id="my-role">
          <p className="case-text" data-reveal>{s.myRole}</p>
        </Section>
      )}

      {s.whatIDid && s.whatIDid.length > 0 && (
        <Section heading={L.whatIDid} id="what-i-did">
          <ul className="bullets">
            {s.whatIDid.map((b) => (
              <li key={b} data-reveal>{b}</li>
            ))}
          </ul>
        </Section>
      )}

      {s.result && s.result.length > 0 && (
        <Section heading={L.result} id="result">
          <ul className="bullets">
            {s.result.map((b) => (
              <li key={b} data-reveal>{b}</li>
            ))}
          </ul>
        </Section>
      )}

      {s.tookFromIt && (
        <Section heading={L.tookFromIt} id="took-from-it">
          <p className="case-text" data-reveal>{s.tookFromIt}</p>
        </Section>
      )}

      {s.status && (
        <Section heading={L.status} id="status">
          <p className="status" data-reveal>{s.status}</p>
        </Section>
      )}

      <nav className="container" aria-label="Case study">
        <div className="case-end">
          <Link href={L.getInTouch.href} className="button">
            <span>{L.getInTouch.label}</span>
            <Arrow />
          </Link>
          <Link href={`/work/${next.slug}/`} className="next-link">
            <span className="next-link__label">{L.next}</span>
            <span className="next-link__title">
              {next.brand}
              <Arrow />
            </span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
