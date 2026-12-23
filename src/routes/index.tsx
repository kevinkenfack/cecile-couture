import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X, MessageCircle, Scissors, Ruler, Sparkles } from 'lucide-react';
import atelier from '@/assets/cecilie-atelier.asset.json';
import textiles from '@/assets/cecilie-textiles.asset.json';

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

function ContactLink({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  return <a className={`contact-button ${className}`} href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />{compact ? 'Discutons ensemble' : 'Parlons de votre projet'}<ArrowUpRight size={18} aria-hidden="true" /></a>;
}

function CouturePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenuOpen(false); document.getElementById('menu-toggle')?.focus(); } };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menuOpen]);
  return <div className="couture-page" data-ready={ready ? 'true' : 'false'}>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <header className="site-header">
      <a href="#top" className="wordmark" aria-label="Cecilie Couture, accueil">cecilie<span>couture</span><span className="brand-dot" aria-hidden="true">.</span></a>
      <nav className="desktop-nav" aria-label="Navigation principale"><a href="#prestations">Le savoir-faire</a><a href="#approche">L’approche</a><a href="#inspirations">Les inspirations</a></nav>
      <a className="header-contact" href={whatsapp} target="_blank" rel="noopener noreferrer">Discutons ensemble <ArrowUpRight size={16} aria-hidden="true" /></a>
      <button id="menu-toggle" className="menu-toggle" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24}/> : <Menu size={24}/>}</button>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Navigation mobile"><a href="#prestations" onClick={() => setMenuOpen(false)}>Le savoir-faire</a><a href="#approche" onClick={() => setMenuOpen(false)}>L’approche</a><a href="#inspirations" onClick={() => setMenuOpen(false)}>Les inspirations</a><a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Discutons ensemble</a></nav>}
    </header>
    <main id="contenu">
      <section id="top" className="hero section" data-own="atelier-opening" data-scene="split" data-ground="page">
        <div className="hero-copy"><h1>Vos envies<br/>prennent forme<span className="title-dot">.</span></h1><p>Couture sur mesure, retouches et tenues de cérémonie. Des pièces pensées pour vous, avec Cecilie.</p><ContactLink/><a className="quiet-link" href="#prestations">Voir le savoir-faire <span aria-hidden="true">↓</span></a></div>
        <figure className="hero-photo" data-ratio="4:5"><img src={atelier.url} alt="Image d’ambiance : robe terracotta sur mannequin et tissu rose dans un atelier de couture" width={1152} height={1440} fetchPriority="high"/><figcaption>Un aperçu de notre univers, une image d’inspiration.</figcaption></figure>
      </section>
      <section id="prestations" className="services section" data-own="sewing-services" data-scene="quiet" data-ground="page">
        <div className="section-heading"><h2>Une tenue,<br/>mille possibilités.</h2><p>Une idée précise ou simplement une envie ? Trouvons ensemble la coupe, le tissu et les détails.</p></div>
        <div className="service-list">
          <article><Scissors className="service-icon" size={28} strokeWidth={1.4} aria-hidden="true"/><h3>Créer à votre mesure</h3><p>Une pièce imaginée pour votre silhouette et vos envies.</p><span className="service-detail">Créations sur mesure</span></article>
          <article><Ruler className="service-icon" size={28} strokeWidth={1.4} aria-hidden="true"/><h3>Faire durer vos vêtements</h3><p>Ourlets et ajustements pour retrouver le plaisir de porter vos vêtements.</p><span className="service-detail">Retouches & ajustements</span></article>
          <article><Sparkles className="service-icon" size={28} strokeWidth={1.4} aria-hidden="true"/><h3>Habiller vos beaux moments</h3><p>Une tenue personnelle pour les occasions qui comptent.</p><span className="service-detail">Tenues de cérémonie</span></article>
        </div>
      </section>
      <section id="approche" className="approach section" data-signature="textile-to-garment" data-own="textile-process" data-scene="split" data-ground="page">
        <figure data-ratio="3:2"><img src={textiles.url} alt="Image d’ambiance : tissus colorés, ciseaux et mètre de couture" width={1536} height={1024} loading="lazy"/></figure>
        <div className="approach-copy"><h2>Tout commence<br/>par une envie.</h2><p className="intro">Une inspiration ou une photo : discutons-en sur WhatsApp.</p><div className="process"><article><h3>Votre idée</h3><p>Une coupe, une couleur, une occasion. Racontez-moi.</p></article><article><h3>Les bons détails</h3><p>Choisissons le tissu, les mesures et les finitions.</p></article><article><h3>Votre pièce</h3><p>Précisons votre projet, son prix et les possibilités.</p></article></div></div>
      </section>
      <section id="inspirations" className="inspirations section" data-own="fabric-close-up" data-scene="quiet" data-ground="page"><div className="section-heading"><h2>De la couleur.<br/>Du caractère.</h2><p>Tissus, textures et détails : quelques inspirations pour imaginer la suite.</p></div><div className="inspiration-images"><figure className="fabric-image"><img src={textiles.url} alt="Inspiration de tissus magenta, terracotta et bordeaux" width={1536} height={1024} loading="lazy"/></figure><figure className="dress-image"><img src={atelier.url} alt="Inspiration d’une robe terracotta et de ses détails" width={1152} height={1440} loading="lazy"/></figure></div><p className="image-disclosure">Images d’ambiance générées, à remplacer par les créations de Cecilie.</p></section>
      <section id="philosophie" className="philosophy section" data-own="personal-style" data-scene="display" data-ground="page"><h2>Le style,<br/>c’est le vôtre.</h2><p>Une couleur que vous aimez. Une coupe dans laquelle vous vous sentez bien. Votre envie reste le point de départ.</p></section>
      <section id="contact" className="contact-section section" data-own="whatsapp-close" data-scene="quiet" data-ground="accent"><h2>Et si on<br/>en parlait ?</h2><p>Une retouche à faire ou une tenue à imaginer ?<br/>Le premier fil, c’est votre message.</p><ContactLink/><span className="contact-note">Sur WhatsApp, tout simplement.</span></section>
    </main>
    <footer className="site-footer"><a href="#top" className="wordmark" aria-label="Cecilie Couture, retour en haut">cecilie<span>couture</span><span className="brand-dot" aria-hidden="true">.</span></a><p>Des envies, du fil et vous.</p><span>© {new Date().getFullYear()} Cecilie Couture</span></footer>
  </div>;
}
