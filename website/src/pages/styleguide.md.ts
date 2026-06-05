import type { APIRoute } from "astro";
import styleguideSource from "./styleguide.md?raw";

function stripFrontmatter(source: string): string {
  if (!source.startsWith("---")) return source;
  const end = source.indexOf("\n---", 3);
  if (end === -1) return source;
  return source.slice(end + 4).replace(/^\n/, "").trim();
}

export const GET: APIRoute = () => {
  return new Response(stripFrontmatter(styleguideSource), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
