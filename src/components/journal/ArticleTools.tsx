"use client";
import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
export function ArticleTools({
  sections,
}: {
  sections: { id: string; title: string }[];
}) {
  const [active, setActive] = useState(sections[0]?.id || "");
  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const body = document.querySelector<HTMLElement>("[data-reading-body]");
    if (!body) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = body.getBoundingClientRect();
      const distance = Math.max(1, bounds.height - innerHeight * .5);
      setProgress(Math.round(Math.min(1, Math.max(0, (innerHeight * .3 - bounds.top) / distance)) * 100));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    const resize = new ResizeObserver(schedule);
    resize.observe(body);
    update();
    return () => { removeEventListener("scroll", schedule); removeEventListener("resize", schedule); resize.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-15% 0px -60% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);
  return (
    <aside className="article-tools">
      <div className="story-reading-progress"><div><span>Tu recorrido</span><strong>{progress}%</strong></div><div role="progressbar" aria-label="Progreso de lectura" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><span style={{ transform: `scaleX(${progress / 100})` }} /></div></div>
      <nav aria-label="En este artículo">
        <span className="eyebrow">EN ESTA IDEA</span>
        <ol>
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <button
        className="article-share"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(
              `${location.origin}${location.pathname}`,
            );
            setMessage("Enlace copiado.");
          } catch {
            setMessage(
              "No se pudo copiar. Puedes compartir la URL de tu navegador.",
            );
          }
        }}
      >
        {message === "Enlace copiado." ? (
          <Check size={14} />
        ) : (
          <Copy size={14} />
        )}
        Copiar enlace
      </button>
      <p className="share-status" role="status">
        {message}
      </p>
    </aside>
  );
}
