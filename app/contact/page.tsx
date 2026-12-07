import type { Metadata } from "next";
import { Arrow, PageHead, Section } from "@/components/Blocks";
import { contact, ui } from "@/content/site";

export const metadata: Metadata = { title: contact.title };

export default function ContactPage() {
  return (
    <>
      <PageHead headline={contact.headline} intro={contact.intro} />
      <div className="container contact-actions" data-reveal>
        <a href={contact.link.href} target="_blank" rel="noopener noreferrer" className="button">
          <span>{contact.link.label}</span>
          <span className="sr-only"> {ui.newTab}</span>
          <Arrow />
        </a>
        <p className="caption">{contact.line}</p>
      </div>
      <div style={{ height: "clamp(3rem, 6vw, 5rem)" }} />
      <Section heading={contact.reasons.heading} id="reasons">
        <ul className="reasons">
          {contact.reasons.items.map((r) => (
            <li className="reason" key={r.title} data-reveal>
              <h3 className="reason__title">{r.title}</h3>
              <p className="reason__text">{r.text}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
