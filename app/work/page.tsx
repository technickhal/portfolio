import type { Metadata } from "next";
import { ClosingCta, PageHead, Section, WorkList } from "@/components/Blocks";
import { work } from "@/content/site";

export const metadata: Metadata = { title: work.title };

export default function WorkPage() {
  return (
    <>
      <PageHead headline={work.headline} intro={work.intro} />
      <Section heading={work.current.heading} intro={work.current.intro} id="current">
        <WorkList items={work.current.items} />
      </Section>
      <Section heading={work.earlier.heading} intro={work.earlier.intro} id="earlier">
        <WorkList items={work.earlier.items} />
      </Section>
      <ClosingCta cta={work.cta} />
    </>
  );
}
