import { ImageResponse } from "next/og";
import { BLOG_POSTS } from "@/data/community";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function JurnalOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#070B14",
          color: "#F8FAFC",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: "22px", color: "#00D4FF", fontWeight: 700 }}>
            &lt;bojonegoro.dev /&gt; · JURNAL
          </span>
          <span style={{ fontSize: "20px", color: "#94A3B8" }}>
            {post?.category || "Artikel"} · {post?.readTime || "Bacaan"}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            {post?.title || "Jurnal BojonegoroDev"}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#94A3B8",
              lineHeight: 1.4,
            }}
          >
            {post?.excerpt ||
              "Catatan teknis dan cerita developer dari komunitas BojonegoroDev."}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #1E293B",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#64748B",
          }}
        >
          <span>Oleh {post?.author || "BojonegoroDev"}</span>
          <span>{post?.date || "2026"}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
