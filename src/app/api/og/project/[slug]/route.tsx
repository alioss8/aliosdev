import { ImageResponse } from "next/og";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const title = project?.title ?? "Proje";
  const tags = project?.tags ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(135deg, #0a0a0a 0%, #171717 100%)",
          color: "#ededed",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 22, color: "#a1a1a1", display: "flex" }}>
          Ali Osman Ilık — Proje
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 600,
            marginTop: 20,
            letterSpacing: -1,
            display: "flex",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 36 }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                fontSize: 22,
                padding: "8px 20px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.08)",
                color: "#ededed",
                display: "flex",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
