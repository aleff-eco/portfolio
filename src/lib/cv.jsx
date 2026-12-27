import { join } from "node:path";
import { Document, Font, Link, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";

const font = (pkg, weight) => ({
  src: join(process.cwd(), "node_modules", "@fontsource", pkg, "files", `${pkg}-latin-${weight}-normal.woff`),
  fontWeight: weight,
});

Font.register({ family: "Inter", fonts: [font("inter", 400), font("inter", 600)] });
Font.register({ family: "Sora", fonts: [font("sora", 600), font("sora", 800)] });
Font.registerHyphenationCallback((word) => [word]);

const s = StyleSheet.create({
  page: { paddingVertical: 44, paddingHorizontal: 50, fontFamily: "Inter", fontSize: 10, fontFeatureSettings: { liga: 0, dlig: 0, clig: 0 }, lineHeight: 1.45, color: "#151d2a" },
  name: { fontFamily: "Sora", fontWeight: 800, fontSize: 24, lineHeight: 1.2 },
  job: { marginTop: 4, fontFamily: "Sora", fontWeight: 600, fontSize: 12, color: "#2b439d" },
  meta: { marginTop: 6, color: "#4e5662" },
  link: { color: "#2b439d", textDecoration: "none" },
  h: { marginTop: 16, marginBottom: 6, paddingBottom: 3, borderBottom: "1pt solid #c9ced5", fontFamily: "Sora", fontWeight: 600, fontSize: 11.5, color: "#2b439d" },
  item: { marginBottom: 9 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  line: { marginBottom: 2 },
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
    {text && <Text>{text}</Text>}
    {results.map((r) => (
      <View key={r} style={s.bullet}>
        <Text style={s.dot}>•</Text>
        <Text style={s.grow}>{r}</Text>
      </View>
    ))}
  </View>
);

const Rows = ({ title, rows }) => (
  <View wrap={false}>
    <Text style={s.h}>{title}</Text>
    {rows.map(([label, value]) => (
      <Text key={label} style={s.line}>
        <Text style={s.strong}>{label}: </Text>
        {value}
      </Text>
    ))}
  </View>
);

export function renderCv(c, lang) {
  return renderToBuffer(
    <Document title={c.title} author="Aleff Espinosa Córdova" language={lang}>
      <Page size="LETTER" style={s.page}>
        <Text style={s.name}>Aleff Espinosa Córdova</Text>
        <Text style={s.job}>{c.job}</Text>
        <Text style={s.meta}>{c.place}</Text>
        <Text>
          {c.links.map(([label, href], i) => (
            <Text key={href}>
              {i > 0 && " · "}
              <Link src={href} style={s.link}>
                {label}
              </Link>
            </Text>
          ))}
        </Text>

        <Text style={s.h}>{c.profile}</Text>
        <Text>{c.profileText}</Text>

        <Text style={s.h}>{c.experience}</Text>
        {c.jobs.map((job) => (
          <Item key={job.org} title={`${job.role} | ${job.org}`} when={job.when} results={job.results} />
        ))}

        <View wrap={false}>
          <Text style={s.h}>{c.projects}</Text>
          {c.work.map((p) => (
            <Item key={p.name} title={`${p.name} | ${p.role}`} when={p.tech} text={p.text} />
          ))}
        </View>

        <Rows title={c.skills} rows={c.skillRows} />

        <View wrap={false}>
          <Text style={s.h}>{c.education}</Text>
          <Item title={`${c.school.role} | ${c.school.org}`} when={c.school.when} text={c.school.text} />
        </View>

        <Rows title={c.certs} rows={c.certRows} />
      </Page>
    </Document>,
  );
}
