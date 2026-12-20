import { DATA } from "@/data/resume";
import { ImageResponse } from "next/og";

// Edge runtime: the Node.js version of next/og fails on Windows paths.
export const runtime = "edge";

export const alt = `Case study by ${DATA.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Screenshots are too large to bundle into an edge function, so they are
 * loaded from the live site. If that fails, the card is drawn without one.
 */
async function loadScreenshot(path: string): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(new URL(path, DATA.url), {
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function CaseStudyImage({
  params,
}: {
  params: { slug: string };
}) {
  const project = DATA.projects.find(
    (p) => "caseStudy" in p && p.caseStudy.slug === params.slug
  );
  const [name, tagline] = (project?.title ?? DATA.name).split(" – ");
  const screenshot = project?.image ? await loadScreenshot(project.image) : null;
  const tags = project ? project.technologies.slice(0, 4) : [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 48,
          padding: "64px",
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            height: "100%",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 22,
                letterSpacing: 3,
                color: "#34d399",
                textTransform: "uppercase",
              }}
            >
              Case study
            </div>
            <div
              style={{
                fontSize: screenshot ? 64 : 80,
                fontWeight: 700,
                letterSpacing: -2,
                marginTop: 16,
                lineHeight: 1.05,
              }}
            >
              {name}
            </div>
            {tagline && (
              <div
                style={{
                  fontSize: 30,
                  marginTop: 16,
                  color: "#a3a3a3",
                  lineHeight: 1.25,
                }}
              >
                {tagline}
              </div>
            )}
            <div
              style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28 }}
            >
              {tags.map((tag) => (
                <div
                  key={tag}
                  style={{
                    fontSize: 20,
                    padding: "6px 14px",
                    borderRadius: 8,
                    background: "#262626",
                    color: "#e5e5e5",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
          <div style={{ fontSize: 24, color: "#737373" }}>
            {`${DATA.name} · ${DATA.url
              .replace(/^https?:\/\//, "")
              .replace(/\/$/, "")}`}
          </div>
        </div>
        {screenshot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={screenshot as unknown as string}
            alt=""
            width={520}
            height={500}
            style={{
              borderRadius: 16,
              border: "2px solid #262626",
              objectFit: "cover",
              objectPosition: "top",
            }}
          />
        )}
      </div>
    ),
    size
  );
}
