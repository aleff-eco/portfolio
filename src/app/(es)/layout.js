import { Document, siteMetadata, siteViewport } from "../Document";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function Layout({ children }) {
  return <Document lang="es-MX">{children}</Document>;
}
