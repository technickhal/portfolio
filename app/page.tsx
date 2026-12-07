import { ClosingCta, Figures, Section, Statement, TextLink, WorkList } from "@/components/Blocks";
import { Hero } from "@/components/Hero";
import { EpisodeCarousel } from "@/components/EpisodeCarousel";
import { home, interviews } from "@/content/site";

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

      <Section heading={home.podcasts.heading} intro={home.podcasts.intro} id="podcasts">
        <EpisodeCarousel items={interviews.episodes.items} labels={home.podcasts} />
        <TextLink href={home.podcasts.link.href}>{home.podcasts.link.label}</TextLink>
      </Section>

      <Section heading={home.editor.heading} id="editor">
        <Statement statement={home.editor.statement} text={home.editor.text} link={home.editor.link} />
      </Section>

      <ClosingCta cta={home.cta} />
    </>
  );
}
