import { content } from "@/content/site";
import { getGithubStats } from "@/lib/github";
import { buildJsonLd } from "@/lib/seo";
import { Career } from "./Career";
import { Cases } from "./Cases";
import { Contact } from "./Contact";
import { ContactFab } from "./ContactFab";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Projects } from "./Projects";
import { Quotes } from "./Quotes";
import { Services } from "./Services";

export async function Site({ locale }) {
  const t = content[locale];
  const github = await getGithubStats();
  const p = t.projects;
  const projects = p.items.map((item) => ({ ...item, role: p.roles[item.role], alt: p.alt(item.name), line: p.lines[item.key] }));

  return (
    <div lang={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(locale)) }} />
      <Header t={t} stars={github.stars} />
      <main>
        <Hero t={t} />
        <Projects title={p.title} sub={p.sub} more={p.more} less={p.less} items={projects} />
        <Quotes q={t.quotes} />
        <Cases c={t.cases} />
        <Services s={t.services} />
        <Career c={t.career} />
        <Contact c={t.contact} />
      </main>
      <Footer t={t} />
      <ContactFab label={t.hero.cta} />
    </div>
  );
}
