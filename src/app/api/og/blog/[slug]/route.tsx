import { ImageResponse } from "next/og";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  let title = "Blog";
  let date = "";
  try {
    const post = getPostBySlug(slug);
    title = post.title;
    date = new Date(post.date).toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    // slug bulunamazsa jenerik başlıkla devam et.
  }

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
          Ali Osman Ilık — Blog
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 600,
            marginTop: 20,
            letterSpacing: -1,
            display: "flex",
          }}
        >
          {title}
        </div>
        {date && (
          <div style={{ fontSize: 24, marginTop: 32, color: "#a1a1a1" }}>
            {date}
          </div>
        )}
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
