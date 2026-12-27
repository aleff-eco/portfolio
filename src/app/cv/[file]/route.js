import { cv } from "@/content/cv";
import { content } from "@/content/site";
import { renderCv } from "@/lib/cv";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(content).map((t) => ({ file: t.cv.file }));
}

export async function GET(_request, { params }) {
  const { file } = await params;
  const t = Object.values(content).find((item) => item.cv.file === file);
  return new Response(await renderCv(cv[t.locale], t.locale), { headers: { "Content-Type": "application/pdf" } });
}
