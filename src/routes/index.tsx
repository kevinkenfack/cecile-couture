import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X, MessageCircle } from 'lucide-react';
import outils from '@/assets/cecilie-outils.asset.json';
import tissus from '@/assets/cecilie-tissus.asset.json';
import fils from '@/assets/cecilie-fils.asset.json';
import machine from '@/assets/cecilie-machine.asset.json';

const whatsapp = 'https://wa.me/237671262483?text=' + encodeURIComponent('Bonjour Cecilie, je souhaite discuter de mon projet de couture.');
const description = 'Créations sur mesure, retouches et tenues de cérémonie avec Cecilie Couture. Parlons de votre projet sur WhatsApp.';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Cecilie Couture — Vos envies prennent forme' },
    { name: 'description', content: description },
    { property: 'og:title', content: 'Cecilie Couture — Vos envies prennent forme' },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'page-type', content: 'service' },
    { name: 'site-kind', content: 'other' },
  ] }),
  component: CouturePage,
});

function ContactLink({ className = '' }: { className?: string }) {
  return <a className={`contact-button ${className}`} href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />Parlons de votre projet<ArrowUpRight size={18} aria-hidden="true" /></a>;
}

function CouturePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    // Original kit runtimes start only after React has hydrated their markup.
    for (const src of ['/assets/openings/openings.js', '/assets/architecture/architecture.js']) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement('script');
      script.src = src; script.async = false;
      document.body.appendChild(script);
    }
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenuOpen(false); document.getElementById('menu-toggle')?.focus(); } };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menuOpen]);
  return <div className="couture-page" data-ready={ready ? 'true' : 'false'}>
    {/* PLAN: service, work-path; split quiet hero; reel-from-words opening; sideways-chapter on #approche; Sofia Sans; dark chapter; six sections. */}
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <header className="site-header">
      <a href="#top" className="wordmark" aria-label="Cecilie Couture, accueil">cecilie<span>couture</span><span className="brand-dot" aria-hidden="true">.</span></a>
      <nav className="desktop-nav" aria-label="Navigation principale"><a href="#prestations">Le savoir-faire</a><a href="#approche">L’approche</a><a href="#inspirations">Les inspirations</a></nav>
      <a className="header-contact" href={whatsapp} target="_blank" rel="noopener noreferrer">Discutons ensemble <ArrowUpRight size={16} aria-hidden="true" /></a>
      <button id="menu-toggle" className="menu-toggle" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24}/> : <Menu size={24}/>}</button>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Navigation mobile"><a href="#prestations" onClick={() => setMenuOpen(false)}>Le savoir-faire</a><a href="#approche" onClick={() => setMenuOpen(false)}>L’approche</a><a href="#inspirations" onClick={() => setMenuOpen(false)}>Les inspirations</a><a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Discutons ensemble</a></nav>}
    </header>
    <main id="contenu">
      <section id="top" className="hero hero--split section" data-hero-scale="quiet" data-hero-align="left" data-enter="unveil" data-opening="reel-from-words" data-own="atelier-opening" data-scene="split" data-ground="page">
        <div className="hero-copy hero__text"><h1><span data-op-word>Vos envies</span><br/><span data-op-word>prennent forme.</span></h1><div className="op-leaves"><p>Couture sur mesure, retouches et tenues de cérémonie. Des pièces pensées pour vous, avec Cecilie.</p><ContactLink/><a className="quiet-link" href="#prestations">Voir le savoir-faire</a></div></div>
        <figure className="hero-photo hero__media" data-op-reel data-ratio="3:2"><img src={outils.url} alt="Ciseaux, fil orange et mètre de couture" width={1800} height={1200} fetchPriority="high" data-source="stand-in" data-subject="outils de couture"/></figure>
      </section>
      <section id="prestations" className="services section" data-op-next data-own="sewing-services" data-scene="bleed" data-ground="page" data-bleed>
        <div className="op-stage">
          <figure className="op-full" data-op-full><img src={outils.url} alt="Outils de couture, photographie d’inspiration" width={1800} height={1200} loading="lazy" data-source="stand-in" data-subject="outils de couture"/></figure>
          <div className="service-content wrap"><h2>Une tenue,<br/>mille possibilités.</h2><div className="service-list" data-list>
            <article><h3>Créer à votre mesure</h3><p>Une pièce imaginée pour votre silhouette et vos envies.</p><span className="service-detail">Créations sur mesure</span></article>
            <article><h3>Faire durer vos vêtements</h3><p>Ourlets et ajustements pour retrouver le plaisir de porter vos vêtements.</p><span className="service-detail">Retouches et ajustements</span></article>
            <article><h3>Habiller vos beaux moments</h3><p>Une tenue personnelle pour les occasions qui comptent.</p><span className="service-detail">Tenues de cérémonie</span></article>
          </div></div>
        </div>
      </section>
      <section id="approche" className="ar-sideways" data-ar-track="sideways" data-signature="textile-to-garment" data-own="textile-process" data-scene="quiet" data-ground="inverse" aria-labelledby="approche-h" data-assumed="Déroulement proposé à confirmer">
        <div className="ar-sideways__pin">
          <div className="wrap ar-sideways__head"><h2 id="approche-h">Tout commence<br/>par une envie.</h2><p className="ar-sideways__count" data-ar-count aria-hidden="true"/></div>
          <div className="ar-sideways__row" role="group" aria-labelledby="approche-h" tabIndex={0}>
            <article className="ar-panel"><figure className="ar-plate" data-ratio="3:2"><img src={tissus.url} alt="Nuancier de tissus et de couleurs" width={1200} height={797} loading="lazy" data-source="stand-in" data-subject="tissus"/></figure><div className="ar-panel__text"><h3>Votre idée</h3><p>Une coupe, une couleur, une occasion. Racontez-moi.</p></div></article>
            <article className="ar-panel"><figure className="ar-plate" data-ratio="3:2"><img src={fils.url} alt="Bobines de fils aux couleurs variées" width={1200} height={800} loading="lazy" data-source="stand-in" data-subject="fils"/></figure><div className="ar-panel__text"><h3>Les bons détails</h3><p>Choisissons le tissu, les mesures et les finitions.</p></div></article>
            <article className="ar-panel"><figure className="ar-plate" data-ratio="3:2"><img src={machine.url} alt="Machine à coudre traditionnelle sur une table" width={1200} height={852} loading="lazy" data-source="stand-in" data-subject="machine à coudre"/></figure><div className="ar-panel__text"><h3>Votre pièce</h3><p>Précisons votre projet, son prix et les possibilités.</p></div></article>
          </div>
        </div>
      </section>
      <section id="inspirations" className="inspirations section" data-own="fabric-colours" data-scene="object" data-ground="inverse"><div className="section-heading"><h2>De la couleur.<br/>Du caractère.</h2><p>Une couleur que vous aimez, une texture qui vous attire : gardez vos inspirations pour notre conversation.</p></div><div className="colour-composition" aria-hidden="true"><span/><span/><span/></div><p className="inspiration-line">Votre inspiration donne le premier fil.</p></section>
      <section id="philosophie" className="philosophy section" data-own="personal-style" data-scene="display" data-ground="page"><h2>Le style,<br/>c’est le vôtre.</h2><p>Une couleur que vous aimez. Une coupe dans laquelle vous vous sentez bien. Votre envie reste le point de départ.</p></section>
      <section id="contact" className="contact-section section" data-own="whatsapp-close" data-scene="quiet" data-ground="page"><h2>Et si on<br/>en parlait ?</h2><div><p>Vos envies prennent forme à partir d’un échange.<br/>Une retouche à faire ou une tenue à imaginer ?</p><ContactLink/><span className="contact-note">Sur WhatsApp, tout simplement.</span></div></section>
    </main>
    <footer className="site-footer"><a href="#top" className="wordmark" aria-label="Cecilie Couture, retour en haut">cecilie<span>couture</span><span className="brand-dot" aria-hidden="true">.</span></a><p>Des envies, du fil et vous.</p><a href="#credits-photos">Crédits photos</a><span>© {new Date().getFullYear()} Cecilie Couture</span><details id="credits-photos"><summary>Photographies d’inspiration</summary><p>Ces images sous licence CC0 ne représentent pas les réalisations de Cecilie.</p><ul><li><a href="https://commons.wikimedia.org/wiki/File:Pexels-photo-461035.jpg" target="_blank" rel="noopener noreferrer">Outils : Myriams-Fotos</a></li><li><a href="https://commons.wikimedia.org/wiki/File:Recurso,_imagen_de_grande.jpg" target="_blank" rel="noopener noreferrer">Nuancier : martynaszulist</a></li><li><a href="https://commons.wikimedia.org/wiki/File:Pile_of_thread_(Unsplash).jpg" target="_blank" rel="noopener noreferrer">Fils : Terri Bleeker</a></li><li><a href="https://commons.wikimedia.org/wiki/File:Antique_sewing_machine_(Unsplash).jpg" target="_blank" rel="noopener noreferrer">Machine : Annie Spratt</a></li></ul><a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">Licence CC0 1.0</a></details></footer>
  </div>;
}
