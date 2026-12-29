import { JournalGrid } from "@/components/journal/JournalGrid";
import { postSummaries } from "@/data/journal";
import { site } from "@/data/site";
import { JsonLd, pageMetadata } from "@/lib/seo";
import Link from "@/components/ui/site-link";
import Image from "@/components/ui/site-image";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { JournalMotion } from "@/components/journal/JournalMotion";
import "@/components/journal/journal-color.css";
export const metadata = pageMetadata(
  "Blog de desarrollo web y automatización en Perú",
  "Guías de JAIAX Labs sobre desarrollo web, automatización con n8n y estrategia digital. Ideas útiles para decidir el siguiente paso de tu negocio.",
  "/blog",
);
export default function Blog() {
  const featured = postSummaries.find(post => post.experience === "automation")!;
  return (
    <main id="main" className="inner-main journal-index journal-color">
      <div className="container">
      <JournalMotion />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Ideas en órbita — JAIAX Labs",
          url: `${site.url}/blog`,
          inLanguage: "es-PE",
          publisher: { "@id": `${site.url}/#organization` },
          blogPost: postSummaries.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${site.url}/blog/${p.slug}`,
            image: `${site.url}${p.image.src}`,
          })),
        }}
      />
      <header className="journal-color-hero">
        <div className="journal-hero-copy">
          <span className="journal-kicker"><span /> EL BLOG DE JAIAX LABS</span>
          <h1>Ideas para hacer<br /><span>crecer tu negocio.</span></h1>
          <p>Web, automatización y decisiones que mueven tu negocio. Aquí las ideas se leen, se exploran y se ponen a prueba.</p>
          <a className="journal-browse" href="#guias">Encuentra tu próxima idea <ArrowDown size={18} /></a>
          <div className="journal-hero-topics"><span>{postSummaries.length} guías interactivas</span><i /><span>Web · IA · n8n · Ventas</span></div>
        </div>
        <Link href={`/blog/${featured.slug}/`} className="journal-feature" data-topic="automation">
          <div className="journal-feature-image"><Image src={featured.image.src} width={1440} height={960} alt={featured.image.alt} loading="eager" fetchPriority="high" /><span className="journal-feature-label"><Sparkles size={15} /> Empieza por aquí</span></div>
          <div className="journal-feature-copy"><span>AUTOMATIZA LO REPETITIVO</span><h2>Menos tareas.<br />Más posibilidades.</h2><p>Descubre qué es n8n y recorre tu primer flujo.</p><span className="journal-feature-arrow"><ArrowUpRight size={25} /></span></div>
        </Link>
      </header>
      <JournalGrid posts={postSummaries} />
      <section className="journal-bottom-banner"><Sparkles size={30} /><div><h2>Una buena idea merece su siguiente paso.</h2><p>Podemos convertirla en una web o una automatización para tu negocio.</p></div><Link href="/contacto?tipo=Mi%20proyecto%20desde%20el%20blog">Hablemos de tu idea <ArrowUpRight size={18} /></Link></section>
      </div>
    </main>
  );
}
