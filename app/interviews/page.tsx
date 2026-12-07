import type { Metadata } from "next";
import { ClosingCta, Figures, PageHead, Section, Statement } from "@/components/Blocks";
import { interviews } from "@/content/site";

export const metadata: Metadata = { title: interviews.title };

export default function InterviewsPage() {
  return (
    <>
      <PageHead headline={interviews.headline} intro={interviews.intro} />
      <Figures items={interviews.figures} />
      <Section heading={interviews.episodes.heading} intro={interviews.episodes.intro} id="episodes">
        <ul className="episodes">
          {interviews.episodes.items.map((e) => (
            <li className="episode" key={e.name} data-reveal>
              <h3 className="episode__name">{e.name}</h3>
              <p className="episode__meta">
                {e.meta.map((m) => (
                  <span key={m} className={m.endsWith("views") ? "accent" : undefined}>
                    {m}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <Section heading={interviews.taught.heading} id="taught">
        <Statement statement={interviews.taught.statement} text={interviews.taught.text} />
      </Section>
      <ClosingCta cta={interviews.cta} />
    </>
  );
}
