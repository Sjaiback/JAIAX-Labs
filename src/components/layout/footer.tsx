import Link from "@/components/ui/site-link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./header";
import { site } from "@/data/site";
import { experience } from "@/i18n/experience";
import { copy } from "@/i18n/copy";
import { labCopy } from "@/i18n/lab";
import { localePath, switchLanguagePath, languageNames, locales, type Locale } from "@/i18n/config";
export function Footer({ locale = "es" }: { locale?: Locale }) {
  const text = copy[locale];
  return (
    <footer className="footer container">
      <div className="footer-top">
        <Link href={localePath(locale)} aria-label={text.home}>
          <Logo />
        </Link>
        <p>
          {text.footer[0]}
          <br />
          {text.footer[1]}
        </p>
        <Link href={`/contacto?lang=${locale}`}>
          {labCopy[locale].quote} <ArrowUpRight size={16} />
        </Link>
      </div>
      <nav className="footer-resources" aria-label={{ es: "Servicios y guías", en: "Services and guides", de: "Leistungen und Ratgeber", it: "Servizi e guide" }[locale]}>
        <Link href={localePath(locale, "/servicios/desarrollo-web-peru/")}>{experience[locale].routes[0][0]}</Link>
        <Link href={localePath(locale, "/servicios/automatizacion-n8n/")}>{ { es: "Automatización con n8n", en: "n8n automation", de: "Automatisierung mit n8n", it: "Automazione con n8n" }[locale]}</Link>
        <Link href={localePath(locale, "/planes/")}>{ { es: "Planes y precios web", en: "Website plans and pricing", de: "Website-Pakete und Preise", it: "Piani web e prezzi" }[locale]}</Link>
        {locale === "es" && <>
          <Link href="/web-desde-70/">Landing page desde US$ 70</Link>
          <Link href="/blog/automatizacion-n8n-negocios/">Qué es n8n y para qué sirve</Link>
          <Link href="/blog/cuanto-cuesta-pagina-web-peru/">Cuánto cuesta una página web en Perú</Link>
          <Link href="/blog/excel-o-sistema-para-mi-negocio/">Excel o un sistema para tu negocio</Link>
          <Link href="/contacto/" contactForm>Formulario de contacto</Link>
        </>}
      </nav>
      <nav className="footer-resources" aria-label={text.language}>
        {locales.map(language => <Link key={language} href={switchLanguagePath("/", language)} hrefLang={language} lang={language} aria-current={language === locale ? "page" : undefined}>{languageNames[language]}</Link>)}
      </nav>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} JAIAX Labs.</span>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <Link id="nosotros" href={localePath(locale,"/estudio/")}>{experience[locale].studio}</Link>
        <Link href="/blog">{text.footer[4]}</Link>
        <Link href="/privacidad">{text.footer[5]}</Link>
      </div>
    </footer>
  );
}
