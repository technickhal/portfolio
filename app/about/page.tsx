import type { Metadata } from "next";
import { ClosingCta, PageHead, Section } from "@/components/Blocks";
import { about } from "@/content/site";

export const metadata: Metadata = { title: about.title };

export default function AboutPage() {
  return (
    <>
      <PageHead headline={about.headline} />
      <Section heading={about.story.heading} id="story">
        <div className="story">
          {about.story.paragraphs.map((p) => (
            <p key={p} data-reveal>{p}</p>
          ))}
        </div>
      </Section>
      <Section heading={about.howIWork.heading} id="how-i-work">
        <ul className="pillars">
          {about.howIWork.items.map((item) => (
            <li className="pillar" key={item.title} data-reveal>
              <h3 className="pillar__title">{item.title}</h3>
              <p className="pillar__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section heading={about.record.heading} id="record">
        <div className="record">
          {about.record.groups.map((g) => (
            <div className="record__group" key={g.heading} data-reveal>
              <h3>{g.heading}</h3>
              <ul className="record__rows">
                {g.rows.map((row) => (
                  <li key={row.join("|")} className={`record__row${row.length === 1 ? " record__row--single" : ""}`}>
                    {row.length === 1 ? (
                      <span className="record__org">{row[0]}</span>
                    ) : (
                      <>
                        <span className="record__org">{row[0]}</span>
                        <span className="record__role">{row[1]}</span>
                        <span className="record__years">{row[2]}</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <ClosingCta cta={about.cta} />
    </>
  );
}
