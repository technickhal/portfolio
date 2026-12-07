import { ClosingCta, Figures, Section, Statement, TextLink, WorkList } from "@/components/Blocks";
import { Hero } from "@/components/Hero";
import { home } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Figures items={home.figures} />

      <Section heading={home.whatIDo.heading} id="what-i-do">
        <ul className="pillars">
          {home.whatIDo.items.map((item) => (
            <li className="pillar" key={item.title} data-reveal>
              <h3 className="pillar__title">{item.title}</h3>
              <p className="pillar__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section heading={home.featured.heading} intro={home.featured.intro} id="featured-work">
        <WorkList items={home.featured.items} />
        <TextLink href={home.featured.link.href}>{home.featured.link.label}</TextLink>
      </Section>

      <Section heading={home.editor.heading} id="editor">
        <Statement statement={home.editor.statement} text={home.editor.text} link={home.editor.link} />
      </Section>

      <ClosingCta cta={home.cta} />
    </>
  );
}
