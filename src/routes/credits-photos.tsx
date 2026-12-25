import { createFileRoute, Link } from '@tanstack/react-router';

const description = 'Sources et licences des photographies d’inspiration de Cecilie Couture.';
export const Route = createFileRoute('/credits-photos')({
  head: () => ({ meta: [
    { title: 'Crédits photos — Cecilie Couture' },
    { name: 'description', content: description },
    { property: 'og:title', content: 'Crédits photos — Cecilie Couture' },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
  component: Credits,
});

function Credits() {
  return <main className="section" style={{ minHeight: '100svh' }}>
    <Link to="/" className="quiet-link">Retour à Cecilie Couture</Link>
    <h1 style={{ marginBlock: '40px' }}>Photographies d’inspiration</h1>
    <p>Ces photographies sous licence CC0 ne représentent pas les réalisations de Cecilie.</p>
    <ul style={{ lineHeight: 2, marginBlock: '32px' }}>
      <li><a href="https://commons.wikimedia.org/wiki/File:Pexels-photo-461035.jpg" target="_blank" rel="noopener noreferrer">Outils : Myriams-Fotos</a></li>
      <li><a href="https://commons.wikimedia.org/wiki/File:Recurso,_imagen_de_grande.jpg" target="_blank" rel="noopener noreferrer">Nuancier : martynaszulist</a></li>
      <li><a href="https://commons.wikimedia.org/wiki/File:Pile_of_thread_(Unsplash).jpg" target="_blank" rel="noopener noreferrer">Fils : Terri Bleeker</a></li>
      <li><a href="https://commons.wikimedia.org/wiki/File:Antique_sewing_machine_(Unsplash).jpg" target="_blank" rel="noopener noreferrer">Machine : Annie Spratt</a></li>
    </ul>
    <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">Licence CC0 1.0</a>
  </main>;
}