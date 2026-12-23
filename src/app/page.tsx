import { AskAI } from "@/components/ask-ai";
import { CurrentlyRotator } from "@/components/currently-rotator";
import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import {
  ClapperboardIcon,
  FileTextIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  SmartphoneIcon,
} from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

const SERVICE_ICONS = [GlobeIcon, SmartphoneIcon, ClapperboardIcon];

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
            {DATA.availability && (
              <BlurFade delay={BLUR_FADE_DELAY * 3}>
                <a
                  href="#services"
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                >
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  {DATA.availability}
                </a>
              </BlurFade>
            )}
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <CurrentlyRotator items={DATA.currently} />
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

      <section id="services" className="scroll-mt-12 space-y-4">
        <SectionHeading
          title="What I Can Do for You"
          subtitle="Available for part-time roles and freelance projects, remote or in Tuguegarao City."
          delay={BLUR_FADE_DELAY * 8}
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {DATA.services.map((service, id) => {
            const Icon = SERVICE_ICONS[id % SERVICE_ICONS.length];
            return (
              <BlurFade
                key={service.title}
                delay={BLUR_FADE_DELAY * 8 + id * 0.05}
              >
                <div className="flex h-full flex-col gap-2 rounded-xl border bg-card p-4">
                  <Icon className="size-5 text-muted-foreground" aria-hidden />
                  <h3 className="font-semibold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1 pt-1">
                    {service.tools.map((tool) => (
                      <Badge
                        key={tool}
                        variant="secondary"
                        className="px-1.5 py-0 text-[10px]"
                      >
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
              </BlurFade>
            );
          })}
        </div>
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              How I work
            </h3>
            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DATA.process.map((step, id) => (
                <li key={step.title} className="flex gap-3 sm:flex-col sm:gap-2">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border bg-card text-xs font-semibold">
                    {id + 1}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold">{step.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <a
            href={`mailto:${DATA.contact.email}?subject=Project%20inquiry`}
            className={buttonVariants({ size: "sm" })}
          >
            <MailIcon className="mr-2 size-4" />
            Tell me about your project
          </a>
        </BlurFade>
      </section>

      <section id="work" className="scroll-mt-12">
        <div className="flex min-h-0 flex-col gap-y-3">
          <SectionHeading title="Experience" delay={BLUR_FADE_DELAY * 9} />
          {DATA.work.map((work, id) => (
            <BlurFade
              key={work.company + work.title}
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
              key={education.school + education.degree}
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
                caseStudyHref={
                  "caseStudy" in project
                    ? `/projects/${project.caseStudy.slug}`
                    : undefined
                }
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
                caseStudyHref={
                  "caseStudy" in project
                    ? `/projects/${project.caseStudy.slug}`
                    : undefined
                }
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
