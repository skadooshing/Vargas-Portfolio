import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  featured?: boolean;
  caseStudyHref?: string;
  className?: string;
}

function MediaWrapper({
  href,
  className,
  children,
}: {
  href?: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (!href) return <div className={className}>{children}</div>;
  return (
    <Link href={href} target="_blank" className={className}>
      {children}
    </Link>
  );
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  featured = false,
  caseStudyHref,
  className,
}: Props) {
  return (
    <Card
      className={cn(
        "flex flex-col overflow-hidden border hover:shadow-lg transition-all duration-300 ease-out h-full",
        featured && "md:flex-row",
        className
      )}
    >
      <MediaWrapper
        href={href}
        className={cn(
          "block overflow-hidden",
          href && "cursor-pointer",
          featured && "md:w-1/2 md:shrink-0"
        )}
      >
        {video && (
          <video
            src={video}
            autoPlay
            loop
            muted
            playsInline
            className={cn(
              "pointer-events-none mx-auto w-full object-cover object-top",
              featured ? "h-56 md:h-full" : "h-40"
            )}
          />
        )}
        {image && !video && (
          <Image
            src={image}
            alt={title}
            width={featured ? 800 : 500}
            height={featured ? 500 : 300}
            className={cn(
              "w-full object-cover object-top transition-transform duration-300 hover:scale-105",
              featured ? "h-56 md:h-full md:min-h-72" : "h-40"
            )}
          />
        )}
      </MediaWrapper>
      <div className="flex flex-1 flex-col">
        <CardHeader className={cn("px-3", featured && "md:px-5 md:pt-5")}>
          <div className="space-y-1">
            {featured && (
              <Badge variant="outline" className="mb-1 w-fit text-[10px]">
                Featured Project
              </Badge>
            )}
            <CardTitle
              className={cn("mt-1 text-base", featured && "md:text-xl")}
            >
              {title}
            </CardTitle>
            <time className="font-sans text-xs text-muted-foreground">
              {dates}
            </time>
            <p
              className={cn(
                "text-pretty font-sans text-muted-foreground",
                featured ? "text-sm" : "text-xs line-clamp-4"
              )}
              title={featured ? undefined : description}
            >
              {description}
            </p>
          </div>
        </CardHeader>
        <CardContent
          className={cn("mt-auto flex flex-col px-3", featured && "md:px-5")}
        >
          {tags && tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {tags.map((tag) => (
                <Badge
                  className="px-1 py-0 text-[10px]"
                  variant="secondary"
                  key={tag}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
        <CardFooter
          className={cn(
            "flex-col items-start gap-3 px-3 pb-3",
            featured && "md:px-5 md:pb-5"
          )}
        >
          {caseStudyHref && (
            <Link
              href={caseStudyHref}
              className="group inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              Read the case study
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
          {links && links.length > 0 && (
            <div className="flex flex-row flex-wrap items-start gap-1">
              {links.map((link, idx) => (
                <Link href={link.href} key={idx} target="_blank">
                  <Badge className="flex gap-2 px-2 py-1 text-[10px]">
                    {link.icon}
                    {link.type}
                  </Badge>
                </Link>
              ))}
            </div>
          )}
        </CardFooter>
      </div>
    </Card>
  );
}
