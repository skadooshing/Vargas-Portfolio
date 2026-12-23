import { DATA } from "@/data/resume";

/**
 * Plain-text summary of the portfolio data, given to the AI assistant so it
 * answers only from what is on the site. The phone number is left out on
 * purpose: visitors are pointed to email instead.
 */
export function buildPortfolioContext(): string {
  const lines: string[] = [];

  lines.push(`# ${DATA.name}`);
  lines.push(`Headline: ${DATA.headline}`);
  lines.push(`Location: ${DATA.location}`);
  lines.push(`About: ${DATA.description}`);
  lines.push(`Currently: ${DATA.currently.join(" ")}`);
  lines.push(`Summary: ${DATA.summary}`);
  lines.push(`Email: ${DATA.contact.email}`);
  lines.push(`LinkedIn: ${DATA.contact.social.LinkedIn.url}`);
  lines.push(`GitHub: ${DATA.contact.social.GitHub.url}`);
  lines.push(`Website: ${DATA.url}`);
  lines.push(`Resume (PDF): ${new URL(DATA.resumeUrl, DATA.url).toString()}`);

  if (DATA.availability) lines.push(`Availability: ${DATA.availability}`);

  lines.push("", "## Services offered");
  for (const service of DATA.services) {
    lines.push(`- ${service.title}: ${service.description}`);
  }

  lines.push("", "## How I work with clients");
  DATA.process.forEach((step, i) => {
    lines.push(`${i + 1}. ${step.title}: ${step.description}`);
  });

  lines.push("", "## Skills");
  for (const group of DATA.skills) {
    lines.push(`- ${group.category}: ${group.items.join(", ")}`);
  }

  lines.push("", "## Work experience");
  for (const job of DATA.work) {
    lines.push(
      `- ${job.title} at ${job.company} (${job.start} - ${job.end}, ${job.location}): ${job.description}`
    );
  }

  lines.push("", "## Education");
  for (const school of DATA.education) {
    const awards =
      "awards" in school ? ` Awards: ${school.awards.join(", ")}.` : "";
    lines.push(
      `- ${school.degree}, ${school.school} (${school.start} - ${school.end}).${awards}`
    );
  }

  lines.push("", "## Projects");
  for (const project of DATA.projects) {
    const links = project.links.map((l) => `${l.type}: ${l.href}`).join("; ");
    lines.push(
      `- ${project.title} (${project.dates}). ${project.description} Technologies: ${project.technologies.join(", ")}.${links ? ` Links: ${links}.` : ""}`
    );
    if ("caseStudy" in project) {
      const study = project.caseStudy;
      lines.push(
        `  Case study (${new URL(`/projects/${study.slug}`, DATA.url).toString()}): role ${study.role}, for ${study.client}, status ${study.status}.`
      );
      for (const section of study.sections) {
        const parts = [
          ...("paragraphs" in section ? section.paragraphs : []),
          ...("bullets" in section ? section.bullets : []),
        ];
        lines.push(`  ${section.heading}: ${parts.join(" ")}`);
      }
    }
  }

  lines.push("", "## Certifications, trainings, competitions and talks");
  for (const item of DATA.hackathons) {
    lines.push(
      `- ${item.title} (${item.dates}${item.location ? `, ${item.location}` : ""}): ${item.description}`
    );
  }

  return lines.join("\n");
}
