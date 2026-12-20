import { DATA } from "@/data/resume";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: DATA.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...DATA.projects.flatMap((project) =>
      "caseStudy" in project
        ? [
            {
              url: new URL(`/projects/${project.caseStudy.slug}`, DATA.url).toString(),
              lastModified: new Date(),
              changeFrequency: "monthly" as const,
              priority: 0.8,
            },
          ]
        : []
    ),
  ];
}
