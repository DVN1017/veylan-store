import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles, Zap } from "lucide-react";
import { BookCover } from "@/components/book-cover";
import { FeaturedOffers } from "@/components/featured-offers";
import { products } from "@/lib/products";

const siteUrl = "https://veylan-store.vercel.app";

const storeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Veylan Store",
      url: siteUrl,
      description: "Boutique de formations et ressources numériques pour apprendre l’intelligence artificielle, développer son activité et créer du contenu.",
      logo: `${siteUrl}/icon.png`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Veylan Store",
      inLanguage: "fr-FR",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "Store",
      "@id": `${siteUrl}/#store`,
      name: "Veylan Store",
      url: siteUrl,
      description: "Formations et ressources numériques en intelligence artificielle, productivité, vente et création de contenu.",
      currenciesAccepted: "XOF",
      parentOrganization: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export const metadata = {
  title: "Formations IA, productivité et business en ligne",
  description: "Découvrez les formations numériques Veylan Store : maîtrisez l’intelligence artificielle, améliorez votre productivité, structurez vos ventes et créez du contenu.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Veylan Store — Formations IA, productivité et business",
    description: "Des méthodes concrètes pour travailler avec l’IA, développer votre activité et créer du contenu.",
    url: siteUrl,
    siteName: "Veylan Store",
    locale: "fr_FR",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <main className="motion-store">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeStructuredData).replace(/</g, "\\u003c") }} />
      <section className="motion-hero">
        <div className="motion-grid-bg" aria-hidden="true" />
        <div className="motion-glow motion-glow-one" aria-hidden="true" />
        <div className="motion-glow motion-glow-two" aria-hidden="true" />
        <div className="container motion-hero-inner">
          <div className="motion-copy">
            <div className="motion-kicker"><span /> VEYLAN DIGITAL LIBRARY <span className="motion-kicker-year">VOL. 01 / 2026</span></div>
            <p className="motion-overline">LE SAVOIR EST UN AVANTAGE.</p>
            <h1>Tournez la page.<br /><em>Changez la suite.</em></h1>
            <p className="motion-description">Des livres et des méthodes numériques pour mieux travailler avec l’IA, développer votre activité et donner vie à vos idées.</p>
            <div className="motion-actions">
              <Link href="/boutique" className="motion-primary">Explorer la collection <ArrowUpRight size={17} /></Link>
              <a href="#collection" className="motion-secondary">Découvrir les livres <ArrowDown size={15} /></a>
            </div>
            <div className="motion-proof"><span><Zap size={14}/> Des méthodes concrètes</span><span><Sparkles size={14}/> Accès numérique</span></div>
          </div>
          <div className="motion-stage" aria-label="Les trois livres de la collection Veylan">
            <div className="motion-stage-ring ring-one" /><div className="motion-stage-ring ring-two" />
            <div className="motion-stage-label"><span>THE KNOWLEDGE SERIES</span><span>01 — 03</span></div>
            <div className="motion-books">
              {products.map((product, index) => (
                <Link href={"/produits/" + product.slug} className={"motion-book motion-book-" + (index + 1)} key={product.id} aria-label={"Découvrir " + product.title}>
                  <BookCover product={product} compact />
                </Link>
              ))}
            </div>
            <div className="motion-stage-caption"><span>01 / 03</span><b>Une nouvelle façon d&apos;apprendre.</b><span>VEYLAN ÉDITIONS</span></div>
          </div>
        </div>
        <div className="container motion-hero-bottom"><span>APPRENDRE AVEC INTENTION</span><span>CRÉER AVEC MÉTHODE</span><span>ÉVOLUER AVEC CONFIANCE</span><a href="#collection" aria-label="Défiler vers la collection"><ArrowDown size={16}/></a></div>
      </section>

      <section className="motion-intro" id="collection">
        <div className="container motion-intro-grid">
          <div><p className="motion-section-label">LA COLLECTION / 001—003</p><h2>Trois livres.<br/><em>Trois nouveaux horizons.</em></h2></div>
          <p>Pas de théorie inutile ni de promesses miracles. Chaque ressource est pensée pour vous transmettre une méthode claire, que vous pouvez comprendre et appliquer à votre rythme.</p>
        </div>
        <div className="container motion-collection">
          {products.map((product,index)=>(
            <article className={"motion-collection-item motion-collection-item-"+(index+1)} key={product.id}>
              <div className="motion-collection-art"><span className="motion-collection-index">0{index+1} / VEYLAN EDITIONS</span><BookCover product={product}/><span className="motion-collection-orbit"/></div>
              <div className="motion-collection-info"><p>VOLUME 0{index+1} · ÉDITION NUMÉRIQUE</p><h3>{product.title}</h3><span>{product.description}</span><div className="motion-collection-bottom"><strong>{new Intl.NumberFormat("fr-FR").format(product.price)} FCFA</strong><Link href={"/produits/"+product.slug}>Découvrir le livre <ArrowUpRight size={16}/></Link></div></div>
            </article>
          ))}
        </div>
      </section>

      <FeaturedOffers />

      <section className="motion-manifesto"><div className="container motion-manifesto-inner"><p className="motion-section-label">VEYLAN / NOTRE PHILOSOPHIE</p><h2>Lire pour comprendre.<br/><em>Apprendre pour construire.</em></h2><p>Votre prochaine idée mérite mieux qu&apos;un onglet oublié. Choisissez une ressource, avancez à votre rythme et transformez vos connaissances en actions.</p><Link href="/boutique" className="motion-primary">Trouver mon prochain livre <ArrowRight size={17}/></Link></div><span className="motion-manifesto-mark">V.</span></section>
    </main>
  );
}
