import { TextLink } from "@/components/Blocks";
import { notFound } from "@/content/site";

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__label">{notFound.label}</p>
      <h1 className="h1">{notFound.headline}</h1>
      <TextLink href={notFound.link.href}>{notFound.link.label}</TextLink>
    </section>
  );
}
