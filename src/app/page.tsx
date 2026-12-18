import { AskAI } from "@/components/ask-ai";
import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { FileTextIcon, MailIcon, MapPinIcon } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

const ACHIEVEMENT_GROUPS = [
  {
    id: "certifications",
    category: "certification",
    title: "Certifications & Trainings",
    subtitle: "Courses and trainings I've completed.",
  },
  {
    id: "hackathons",
    category: "event",
    title: "Competitions & Talks",
    subtitle: "Competitions I've joined and events where I've presented.",
  },
] as const;

function SectionHeading({
  title,
  subtitle,
  delay,
}: {
  title: string;
  subtitle?: string;
  delay: number;
}) {
  return (
    <BlurFade delay={delay}>
      <div className="space-y-1">
        <h2 className="text-xl font-bold">{title}</h2>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </BlurFade>
  );
}

export default function Page() {
  const featuredProjects = DATA.projects.filter(
    (p) => "featured" in p && p.featured
  );
  const otherProjects = DATA.projects.filter(
    (p) => !("featured" in p && p.featured)
  );

  return (
    <main className="flex flex-col min-h-[100dvh] space-y-14">
      <section id="hero" className="scroll-mt-12 space-y-8">
        <div className="flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 flex-col space-y-3">
            <BlurFadeText
              delay={BLUR_FADE_DELAY}
              className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
              yOffset={8}
              text={`Hi, I'm ${DATA.name.split(" ")[0]} 👋`}
            />
            <BlurFadeText
              delay={BLUR_FADE_DELAY * 2}
              className="text-lg font-semibold md:text-2xl"
              text={DATA.headline}
            />
            <BlurFadeText
              delay={BLUR_FADE_DELAY * 3}
              className="max-w-[600px] text-muted-foreground md:text-lg"
              text={DATA.description}
            />
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <div className="inline-flex max-w-[600px] items-start gap-2 rounded-lg border bg-card px-3 py-2 text-sm">
                <span className="relative mt-1.5 flex size-2 shrink-0">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                <span>
                  <span className="font-semibold">Currently:</span>{" "}
                  <span className="text-muted-foreground">{DATA.currently}</span>
                </span>
              </div>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <Link
                href={DATA.locationLink}
                target="_blank"
                className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
              >
                <MapPinIcon className="size-4" />
                {DATA.location}
              </Link>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 5}>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={DATA.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ size: "sm" })}
                >
                  <FileTextIcon className="mr-2 size-4" />
                  View Resume
                </a>
                <a
                  href={`mailto:${DATA.contact.email}`}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  <MailIcon className="mr-2 size-4" />
                  Email Me
                </a>
              </div>
            </BlurFade>
          </div>
          <BlurFade delay={BLUR_FADE_DELAY}>
            <Avatar className="size-28 border md:size-44">
              <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
              <AvatarFallback>{DATA.initials}</AvatarFallback>
            </Avatar>
          </BlurFade>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {DATA.stats.map((stat, id) => (
            <BlurFade key={stat.label} delay={BLUR_FADE_DELAY * 6 + id * 0.05}>
              <div className="h-full rounded-xl border bg-card p-4">
                <div className="text-2xl font-bold tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="about" className="scroll-mt-12 space-y-3">
        <SectionHeading title="About" delay={BLUR_FADE_DELAY * 7} />
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <Markdown className="prose max-w-3xl text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>

      <section id="work" className="scroll-mt-12">
        <div className="flex min-h-0 flex-col gap-y-3">
          <SectionHeading title="Experience" delay={BLUR_FADE_DELAY * 9} />
          {DATA.work.map((work, id) => (
            <BlurFade
              key={work.company}
              delay={BLUR_FADE_DELAY * 10 + id * 0.05}
            >
              <ResumeCard
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                href={work.href}
                badges={work.badges}
                period={`${work.start} - ${work.end ?? "Present"}`}
                description={work.description}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      <div className="grid gap-14 md:grid-cols-2 md:gap-8">
      <section id="education" className="scroll-mt-12">
        <div className="flex min-h-0 flex-col gap-y-3">
          <SectionHeading title="Education" delay={BLUR_FADE_DELAY * 11} />
          {DATA.education.map((education, id) => (
            <BlurFade
              key={education.school}
              delay={BLUR_FADE_DELAY * 12 + id * 0.05}
            >
              <ResumeCard
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
                awards={"awards" in education ? education.awards : undefined}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="skills" className="scroll-mt-12">
        <div className="flex min-h-0 flex-col gap-y-3">
          <SectionHeading title="Skills" delay={BLUR_FADE_DELAY * 13} />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DATA.skills.map((group, id) => (
              <BlurFade
                key={group.category}
                delay={BLUR_FADE_DELAY * 14 + id * 0.05}
              >
                <div className="h-full rounded-xl border bg-card p-3">
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {group.items.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      </div>

      <section id="projects" className="scroll-mt-12 space-y-4">
        <SectionHeading
          title="Projects"
          subtitle="Systems I've designed and built for government offices, businesses, and school."
          delay={BLUR_FADE_DELAY * 15}
        />
        {featuredProjects.map((project) => (
          <BlurFade key={project.title} delay={BLUR_FADE_DELAY * 16}>
            <ProjectCard
              featured
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              links={project.links}
            />
          </BlurFade>
        ))}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, id) => (
            <BlurFade
              key={project.title}
              delay={BLUR_FADE_DELAY * 17 + id * 0.05}
            >
              <ProjectCard
                href={project.href}
                title={project.title}
                description={project.description}
                dates={project.dates}
                tags={project.technologies}
                image={project.image}
                video={project.video}
                links={project.links}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      {ACHIEVEMENT_GROUPS.map((group, groupIndex) => (
        <section
          key={group.id}
          id={group.id}
          className="scroll-mt-12 space-y-4"
        >
          <SectionHeading
            title={group.title}
            subtitle={group.subtitle}
            delay={BLUR_FADE_DELAY * (18 + groupIndex)}
          />
          <BlurFade delay={BLUR_FADE_DELAY * (19 + groupIndex)}>
            <ul className="mb-4 ml-4 max-w-3xl divide-y divide-dashed border-l">
              {DATA.hackathons
                .filter((item) => item.category === group.category)
                .map((item, id) => (
                  <BlurFade
                    key={item.title + item.dates}
                    delay={BLUR_FADE_DELAY * (20 + groupIndex) + id * 0.05}
                  >
                    <HackathonCard
                      title={item.title}
                      description={item.description}
                      location={item.location}
                      dates={item.dates}
                      image={item.image}
                      links={item.links}
                    />
                  </BlurFade>
                ))}
            </ul>
          </BlurFade>
        </section>
      ))}

      <section id="ask" className="scroll-mt-12">
        <BlurFade delay={BLUR_FADE_DELAY * 21}>
          <AskAI firstName={DATA.name.split(" ")[0]} />
        </BlurFade>
      </section>

      <section id="contact" className="scroll-mt-12">
        <BlurFade delay={BLUR_FADE_DELAY * 21}>
          <div className="rounded-2xl border bg-card px-6 py-10 text-center space-y-3">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Get in Touch
            </h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground">
              Want to chat? Send me a message{" "}
              <Link
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                className="text-blue-500 hover:underline"
              >
                on LinkedIn
              </Link>{" "}
              or{" "}
              <a
                href={`mailto:${DATA.contact.email}`}
                className="text-blue-500 hover:underline"
              >
                email me
              </a>{" "}
              and I&apos;ll get back to you as soon as I can.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <a
                href={`mailto:${DATA.contact.email}`}
                className={buttonVariants({ size: "sm" })}
              >
                <MailIcon className="mr-2 size-4" />
                {DATA.contact.email}
              </a>
              <a
                href={DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                <FileTextIcon className="mr-2 size-4" />
                View Resume
              </a>
            </div>
          </div>
        </BlurFade>
      </section>
    </main>
  );
}
