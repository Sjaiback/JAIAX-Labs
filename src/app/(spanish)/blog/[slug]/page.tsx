import { notFound } from "next/navigation";
import Link from "@/components/ui/site-link";
import { ArrowLeft, ArrowUpRight, Lightbulb, FlaskConical, ArrowDown, Clock3 } from "lucide-react";
import { journalPosts, postSummaries, publishedDate } from "@/data/journal";
import { site } from "@/data/site";
import { servicePages } from "@/data/service-pages";
import Image from "@/components/ui/site-image";
import { ArticleTools } from "@/components/journal/ArticleTools";
import { ArticlePlayground } from "@/components/journal/ArticlePlayground";
import { articleExperiences } from "@/data/article-experiences";
import { JournalCard } from "@/components/journal/JournalGrid";
import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/paths";
import { JournalMotion } from "@/components/journal/JournalMotion";
import "@/components/journal/journal-color.css";
import "@/components/journal/article-studio.css";
export function generateStaticParams() {
  return journalPosts.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = journalPosts.find((p) => p.slug === slug);
  if (!p) return { title: "Artículo no encontrado", robots: { index: false } };
  const base = pageMetadata(
    p.title,
    p.description,
    `/blog/${p.slug}`,
    "article",
    p.image.src,
  );
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      images: [{ url: `${site.url}${p.image.src}`, width: p.image.width, height: p.image.height, alt: p.image.alt }],
      publishedTime: `${p.date}T12:00:00-05:00`,
      modifiedTime: `${p.updated || p.date}T12:00:00-05:00`,
      authors: [`${site.url}/estudio/`],
      section: p.category,
    },
  };
}
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = journalPosts.find((p) => p.slug === slug);
  if (!p) notFound();
  const service = servicePages.find((item) => item.slug === p.relatedService)!;
  const exercise = p.exercise || articleExperiences[p.experience];
  const related = postSummaries.filter(item => item.slug !== slug).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 3);
  return (
    <main id="main" className="inner-main article-page journal-color article-studio" data-topic={p.experience}>
      <JournalMotion />
      <div className="container">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: p.title,
            description: p.description,
            datePublished: `${p.date}T12:00:00-05:00`,
            dateModified: `${p.updated || p.date}T12:00:00-05:00`,
            inLanguage: "es-PE",
            mainEntityOfPage: `${site.url}/blog/${p.slug}/`,
            author: {
              "@type": "Organization",
              name: site.name,
              url: `${site.url}/estudio/`,
            },
            publisher: { "@id": `${site.url}/#organization` },
            image: [`${site.url}${p.image.src}`],
          }}
        />
        <JsonLd
          data={breadcrumbs([
            { name: "Inicio", path: "/es/" },
            { name: "Blog", path: "/blog" },
            { name: p.title, path: `/blog/${p.slug}` },
          ])}
        />
        <Link className="text-link" href="/blog">
          <ArrowLeft size={15} />
          Volver a las ideas
        </Link>
        <div className="story-hero">
        <header className="article-header">
          <span className="article-topic-pill">{p.category} · Guía práctica</span>
          <h1>{p.title}</h1>
          <p>{p.description}</p>
          <a className="text-link article-try-link" href="#ejemplo-interactivo"><FlaskConical size={17} aria-hidden="true" /> Ir al laboratorio <ArrowDown size={16} aria-hidden="true" /></a>
          <div className="article-byline">
            <span>POR JAIAX LABS</span>
            <time dateTime={p.date}>{publishedDate(p.date)}</time>
            {p.updated && <span>Actualizado el <time dateTime={p.updated}>{publishedDate(p.updated)}</time></span>}
            <span><Clock3 size={12} /> {p.minutes} min de lectura</span>
          </div>
        </header>
        <figure className="story-art">
        <div className="article-visual">
          <picture>
            <source media="(max-width: 700px)" srcSet={assetPath(p.image.thumbnail)} />
            <Image className="journal-illustration" src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="eager" fetchPriority="high" />
          </picture>
        </div>
        <figcaption><FlaskConical size={14} /> Una idea para leer. Un ejemplo para probar.</figcaption>
        </figure>
        </div>
        <aside className="story-key-idea"><span><Lightbulb size={24} /></span><div><strong>Quédate con esta idea</strong><p>{p.takeaway}</p></div><a href="#lectura" aria-label="Empezar la lectura"><ArrowDown size={20} /></a></aside>
        <div className="article-layout">
          <ArticleTools
            sections={p.sections.flatMap((s, index) => [
              { id: s.id, title: s.title },
              ...(index === 0 ? [{ id: "ejemplo-interactivo", title: exercise.title }] : []),
            ])}
          />
          <article id="lectura" className="article-body" data-reading-body>
            {p.sections.map((s, i) => (
              <div key={s.id}>
              <section id={s.id} className="story-section">
                <span className="article-section-number">{String(i + 1).padStart(2, "0")} <span>/ {String(p.sections.length).padStart(2, "0")}</span></span>
                <h2>{s.title}</h2>
                {s.paragraphs.map((text) => (
                  <p key={text.slice(0, 50)}>{text}</p>
                ))}
                {s.points && (
                  <ul>
                    {s.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {s.links && <ul>{s.links.map((link) => (
                  <li key={link.href}><Link className="text-link" href={link.href}>{link.label}<ArrowUpRight size={14} /></Link></li>
                ))}</ul>}
              </section>
              {i === 0 && <ArticlePlayground kind={p.experience} exercise={p.exercise} />}
              </div>
            ))}
            {p.sources.length > 0 && (
              <section className="article-sources">
                <h2>Para seguir explorando</h2>
                <ul>
                  {p.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.title}
                        <ArrowUpRight size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <div className="article-next-step">

              <h2>{service.id === "web" ? "¿Necesitas una web para tu negocio?" : "¿Quieres automatizar un proceso?"}</h2>
              <p>
                {service.intro}
              </p>
              <Link
                href={`/servicios/${p.relatedService}`}
                className="button button-gold"
              >
                {service.id === "web" ? "Ver el servicio de desarrollo web" : "Ver el servicio de automatización con n8n"}
                <ArrowUpRight size={16} />
              </Link>
              <p><Link className="text-link" href={`/contacto?tipo=${encodeURIComponent(service.type)}`}>Cotizar por WhatsApp <ArrowUpRight size={14} /></Link></p>
            </div>
          </article>
        </div>
        <section className="section story-related">
          <div className="section-row">
            <h2 className="journal-related-title">Sigue conectando ideas<span>.</span></h2>
            <Link href="/blog" className="text-link">
              Todas las ideas
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="journal-grid">
            {related
              .map((item, i) => (
                <JournalCard key={item.slug} post={item} index={i} />
              ))}
          </div>
        </section>
      </div>
    </main>
  );
}
