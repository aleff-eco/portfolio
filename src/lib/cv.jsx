import { join } from "node:path";
import { Document, Font, Link, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import { LINKS, SITE_URL, certs, certsWip } from "@/content/site";

const font = (pkg, weight) => ({
  src: join(process.cwd(), "node_modules", "@fontsource", pkg, "files", `${pkg}-latin-${weight}-normal.woff`),
  fontWeight: weight,
});

Font.register({ family: "Inter", fonts: [font("inter", 400), font("inter", 600)] });
Font.register({ family: "Sora", fonts: [font("sora", 600), font("sora", 800)] });
Font.registerHyphenationCallback((word) => [word]);

const s = StyleSheet.create({
  page: { paddingVertical: 40, paddingHorizontal: 46, fontFamily: "Inter", fontSize: 9.5, fontFeatureSettings: { liga: 0, dlig: 0, clig: 0 }, lineHeight: 1.45, color: "#151d2a" },
  name: { fontFamily: "Sora", fontWeight: 800, fontSize: 24, lineHeight: 1.2 },
  job: { marginTop: 4, fontFamily: "Sora", fontWeight: 600, fontSize: 12, color: "#2b439d" },
  meta: { marginTop: 6, color: "#4e5662" },
  link: { color: "#2b439d", textDecoration: "none" },
  h: { marginTop: 16, marginBottom: 6, paddingBottom: 3, borderBottom: "1pt solid #c9ced5", fontFamily: "Sora", fontWeight: 600, fontSize: 11.5, color: "#2b439d" },
  item: { marginBottom: 9 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  strong: { fontWeight: 600 },
  muted: { color: "#4e5662" },
  bullet: { flexDirection: "row", marginTop: 1.5 },
  dot: { width: 10 },
  grow: { flex: 1 },
});

const Item = ({ title, when, text, results = [] }) => (
  <View style={s.item} wrap={false}>
    <View style={s.row}>
      <Text style={s.strong}>{title}</Text>
      <Text style={s.muted}>{when}</Text>
    </View>
    <Text>{text}</Text>
    {results.map((r) => (
      <View key={r} style={s.bullet}>
        <Text style={s.dot}>•</Text>
        <Text style={s.grow}>{r}</Text>
      </View>
    ))}
  </View>
);

const ext = (url) => (
  <Link src={url} style={s.link}>
    {url.replace(/^https:\/\/(www\.)?|\/$/g, "")}
  </Link>
);

export function renderCv(t) {
  const c = t.cv;
  const jobs = t.career.items.slice(0, -1);
  const school = t.career.items.at(-1);
  const own = t.projects.items.filter((p) => p.role === "oss");
  const when = (item) => (item.now ? `${item.when} ${item.sn.toLowerCase()}` : item.when);

  return renderToBuffer(
    <Document title={c.title} author="Aleff Espinosa Córdova" language={t.locale}>
      <Page size="LETTER" style={s.page}>
        <Text style={s.name}>Aleff Espinosa Córdova</Text>
        <Text style={s.job}>{t.seo.jobTitle}</Text>
        <Text style={s.meta}>{c.place}</Text>
        <Text>
          {ext(SITE_URL)} · {ext(LINKS.linkedin)} · {ext(LINKS.github)}
        </Text>

        <Text style={s.h}>{c.profile}</Text>
        <Text>
          {t.seo.personDescription} {c.profileText}
        </Text>

        <Text style={s.h}>{c.experience}</Text>
        {jobs.map((job) => (
          <Item key={job.org} title={`${job.role} — ${job.org}`} when={when(job)} text={job.summary} results={job.results} />
        ))}

        <View wrap={false}>
          <Text style={s.h}>{c.projects}</Text>
          {own.map((p) => (
            <Item key={p.key} title={p.name} when={p.tags.join(", ")} text={t.projects.lines[p.key]} />
          ))}
        </View>

        <View wrap={false}>
          <Text style={s.h}>{c.skills}</Text>
          {t.services.techCols.map((col) => (
            <Text key={col.title}>
              <Text style={s.strong}>{col.title}: </Text>
              {col.items.join(", ").replaceAll(" · ", ", ")}
            </Text>
          ))}
        </View>

        <Text style={s.h}>{c.education}</Text>
        <Item title={`${school.role} — ${school.org}`} when={when(school)} text={school.results[0]} />

        <View wrap={false}>
          <Text style={s.h}>{t.career.certsTitle}</Text>
          {certsWip.map((cert) => (
            <Text key={cert.code}>
              AWS {cert.name} – {cert.level} ({t.career.certWip.toLowerCase()})
            </Text>
          ))}
          {certs.map((cert) => (
            <Text key={cert.name}>
              {cert.provider}: {cert.name}, {cert.year}
            </Text>
          ))}
        </View>
      </Page>
    </Document>,
  );
}
