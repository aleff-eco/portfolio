import { NotFound } from "@/components/NotFound";
import { content } from "@/content/site";
import { Document, siteMetadata, siteViewport } from "./Document";

export const metadata = { ...siteMetadata, title: content.es.notFound.seo };
export const viewport = siteViewport;

export default function GlobalNotFound() {
  return (
    <Document lang="es-MX">
      <NotFound />
    </Document>
  );
}
