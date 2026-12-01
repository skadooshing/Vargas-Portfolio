import { DATA } from "@/data/resume";
import { ImageResponse } from "next/og";

// Edge runtime: the Node.js version of next/og fails on Windows paths.
export const runtime = "edge";

export const alt = `${DATA.name} — ${DATA.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // If you change your profile photo, update this path too.
  const photoSrc = await fetch(
    new URL("../../public/try.jpg", import.meta.url)
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "80px",
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "700px",
          }}
        >
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -2 }}>
            {DATA.name}
          </div>
          <div style={{ fontSize: 36, marginTop: 16, color: "#d4d4d4" }}>
            {DATA.headline}
          </div>
          <div style={{ fontSize: 26, marginTop: 28, color: "#a3a3a3" }}>
            {DATA.description}
          </div>
          <div style={{ fontSize: 24, marginTop: 40, color: "#737373" }}>
            {DATA.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc as unknown as string}
          alt=""
          width={300}
          height={300}
          style={{
            borderRadius: "9999px",
            objectFit: "cover",
            border: "6px solid #262626",
          }}
        />
      </div>
    ),
    size
  );
}
