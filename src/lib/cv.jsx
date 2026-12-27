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
  page: { paddingTop: 40, paddingBottom: 36, fontFamily: "Inter", fontSize: 9.7, fontFeatureSettings: { liga: 0, dlig: 0, clig: 0 }, lineHeight: 1.42, color: "#151d2a" },
  bar: { position: "absolute", top: 0, left: 0, right: 0, height: 6, backgroundColor: "#2b439d" },
  head: { marginTop: -40, paddingTop: 30, paddingBottom: 14, paddingHorizontal: 48, backgroundColor: "#eef1fa" },
  name: { fontFamily: "Sora", fontWeight: 800, fontSize: 27, lineHeight: 1.2 },
  role: { marginTop: 3, fontFamily: "Sora", fontWeight: 600, fontSize: 12, color: "#2b439d" },
  meta: { marginTop: 7, color: "#414956" },
  link: { color: "#2b439d", textDecoration: "none" },
  facts: { flexDirection: "row", gap: 8, marginTop: 11 },
  fact: { flex: 1, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6, backgroundColor: "#ffffff" },
  number: { fontFamily: "Sora", fontWeight: 800, fontSize: 15, lineHeight: 1.25, color: "#2b439d" },
  caption: { fontSize: 9, color: "#414956" },
  body: { paddingHorizontal: 48 },
  h: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 11, marginBottom: 7 },
  title: { fontFamily: "Sora", fontWeight: 600, fontSize: 13, color: "#2b439d" },
  rule: { flex: 1, height: 1, backgroundColor: "#cbd3ea" },
  item: { marginBottom: 8 },
  job: { marginBottom: 8, paddingLeft: 17 },
  rail: { position: "absolute", top: 12, bottom: -12, left: 3, width: 1, backgroundColor: "#cbd3ea" },
  node: { position: "absolute", top: 4, left: 0, width: 7, height: 7, borderRadius: 3.5, backgroundColor: "#2b439d" },
  line: { marginBottom: 2.5 },
  label: { fontWeight: 600 },
  strong: { fontWeight: 600, fontSize: 11 },
  org: { fontWeight: 600, color: "#2b439d" },
  muted: { color: "#4e5662" },
  bullet: { flexDirection: "row", marginTop: 1.5 },
  dot: { width: 10, color: "#2b439d" },
  grow: { flex: 1 },
});

const H = ({ children }) => (
  <View style={s.h}>
    <Text style={s.title}>{children}</Text>
    <View style={s.rule} />
  </View>
);

const withFigures = (text) =>
  text.split(/(\d[\d,]*\+?(?:\s?%)?)/).map((part, i) =>
    i % 2 ? (
      <Text key={i} style={s.label}>
        {part}
      </Text>
    ) : (
      part
    ),
  );

const Item = ({ title, org, when, text, results = [], last }) => (
  <View style={results.length ? s.job : s.item} wrap={false}>
    {results.length > 0 && !last && <View style={s.rail} />}
    {results.length > 0 && <View style={s.node} />}
    <Text style={s.strong}>{title}</Text>
    <Text style={s.muted}>
      <Text style={s.org}>{org}</Text> · {when}
    </Text>
    {text && <Text>{withFigures(text)}</Text>}
    {results.map((r) => (
      <View key={r} style={s.bullet}>
        <Text style={s.dot}>•</Text>
        <Text style={s.grow}>{withFigures(r)}</Text>
      </View>
    ))}
  </View>
);

const Rows = ({ title, rows }) => (
  <View wrap={false}>
    <H>{title}</H>
    {rows.map(([label, value]) => (
      <Text key={label} style={s.line}>
        <Text style={s.label}>{label}: </Text>
        {value}
      </Text>
    ))}
  </View>
);

export function renderCv(c, lang) {
  const [first, ...jobs] = c.jobs.map((job, i) => (
    <Item key={job.org} title={job.role} org={job.org} when={job.when} results={job.results} last={i === c.jobs.length - 1} />
  ));

  return renderToBuffer(
    <Document title={c.title} author="Aleff Espinosa Córdova" language={lang}>
      <Page size="LETTER" style={s.page}>
        <View style={s.head}>
          <Text style={s.name}>Aleff Espinosa Córdova</Text>
          <Text style={s.role}>{c.job}</Text>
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
          <View style={s.facts}>
            {c.facts.map(([number, label]) => (
              <View key={label} style={s.fact}>
                <Text style={s.number}>{number}</Text>
                <Text style={s.caption}>{label}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={s.bar} fixed />

        <View style={s.body}>
          <H>{c.profile}</H>
          <Text>{c.profileText}</Text>

          <Rows title={c.skills} rows={c.skillRows} />

          <View wrap={false}>
            <H>{c.experience}</H>
            {first}
          </View>
          {jobs}

          <View wrap={false}>
            <H>{c.projects}</H>
            {c.work.map((p) => (
              <Item key={p.name} title={p.name} org={p.role} when={p.tech} text={p.text} />
            ))}
          </View>

          <View wrap={false}>
            <H>{c.education}</H>
            <Item title={c.school.role} org={c.school.org} when={c.school.when} text={c.school.text} />
          </View>

          <Rows title={c.certs} rows={c.certRows} />
        </View>
      </Page>
    </Document>,
  );
}
