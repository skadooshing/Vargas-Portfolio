import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { ArrowLeftIcon, MailIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const BLUR_FADE_DELAY = 0.04;

type Section = {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

function getCaseStudies() {
  return DATA.projects.flatMap((project) =>
    "caseStudy" in project ? [{ project, study: project.caseStudy }] : []
  );
}

function findCaseStudy(slug: string) {
  return getCaseStudies().find(({ study }) => study.slug === slug);
}

export function generateStaticParams() {
  return getCaseStudies().map(({ study }) => ({ slug: study.slug }));
}

export const dynamicParams = false;

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const found = findCaseStudy(params.slug);
  if (!found) return {};
  const { project, study } = found;
  const title = `${project.title.split(" – ")[0]} case study`;
  const url = `/projects/${study.slug}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${DATA.name}`,
      description: study.summary,
      url,
      siteName: DATA.name,
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${DATA.name}`,
      description: study.summary,
    },
  };
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const found = findCaseStudy(params.slug);
  if (!found) notFound();
  const { project, study } = found;
  const [name, tagline] = project.title.split(" – ");

  const facts = [
    { label: "Role", value: study.role },
    { label: "For", value: study.client },
    { label: "When", value: project.dates },
    { label: "Status", value: study.status },
  ];

  return (
    <main className="flex min-h-[100dvh] flex-col space-y-10">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4" />
          All projects
        </Link>
      </BlurFade>

      <header className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Case study
          </p>
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            {name}
          </h1>
          {tagline && (
            <p className="text-lg text-muted-foreground">{tagline}</p>
          )}
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <p className="max-w-2xl text-pretty">{study.summary}</p>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-xl border bg-card p-3">
                <dt className="text-xs text-muted-foreground">{fact.label}</dt>
                <dd className="text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <div className="flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: "sm", variant: "outline" })}
              >
                <span className="mr-2 [&>svg]:size-4">{link.icon}</span>
                {link.type}
              </a>
            ))}
          </div>
        </BlurFade>
      </header>

      {project.image && (
        <BlurFade delay={BLUR_FADE_DELAY * 6}>
          <Image
            src={project.image}
            alt={`Screenshot of ${name}`}
            width={1200}
            height={750}
            priority
            className="w-full rounded-xl border object-cover object-top"
          />
        </BlurFade>
      )}

      {(study.sections as readonly Section[]).map((section, id) => (
        <BlurFade key={section.heading} delay={BLUR_FADE_DELAY * (7 + id)}>
          <section className="space-y-3">
            <h2 className="text-xl font-bold">{section.heading}</h2>
            {section.paragraphs?.map((text) => (
              <p
                key={text}
                className="max-w-3xl text-pretty text-sm text-muted-foreground sm:text-base"
              >
                {text}
              </p>
            ))}
            {section.bullets && (
              <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm text-muted-foreground sm:text-base">
                {section.bullets.map((text) => (
                  <li key={text} className="text-pretty">
                    {text}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </BlurFade>
      ))}

      {"gallery" in study && (
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <section className="space-y-3">
            <h2 className="text-xl font-bold">{study.gallery.title}</h2>
            <p className="text-sm text-muted-foreground">{study.gallery.note}</p>
            <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
              {study.gallery.images.map((shot) => (
                <figure
                  key={shot.src}
                  className="w-44 shrink-0 snap-start space-y-2 sm:w-auto"
                >
                  <Image
                    src={shot.src}
                    alt={shot.caption}
                    width={360}
                    height={780}
                    className="w-full rounded-2xl border bg-card"
                  />
                  <figcaption className="text-xs text-muted-foreground">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </BlurFade>
      )}

      <BlurFade delay={BLUR_FADE_DELAY * 12}>
        <section className="space-y-3">
          <h2 className="text-xl font-bold">Built with</h2>
          <div className="flex flex-wrap gap-1">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </section>
      </BlurFade>

      <BlurFade delay={BLUR_FADE_DELAY * 13}>
        <div className="space-y-3 rounded-2xl border bg-card px-6 py-8 text-center">
          <h2 className="text-xl font-bold">Need something like this?</h2>
          <p className="mx-auto max-w-md text-sm text-muted-foreground">
            I build web and mobile systems for offices and businesses. Tell me
            what you need and I&apos;ll get back to you.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <a
              href={`mailto:${DATA.contact.email}?subject=Project%20inquiry`}
              className={buttonVariants({ size: "sm" })}
            >
              <MailIcon className="mr-2 size-4" />
              Email me
            </a>
            <Link
              href="/#projects"
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              See other projects
            </Link>
          </div>
        </div>
      </BlurFade>
    </main>
  );
}
