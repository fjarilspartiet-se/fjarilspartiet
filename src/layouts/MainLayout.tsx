import { useState, useRef } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Logo from '../components/Logo';

const navigation = [
  { href: '/vision', label: 'Vision', paths: ['/vision'] },
  { href: '/det-har-star-vi-for', label: 'Idéer', paths: ['/det-har-star-vi-for', '/forslag', '/aubi-systemiskt-perspektiv'] },
  { href: '/utforska', label: 'Utforska', paths: ['/utforska', '/helhet', '/manifest', '/dokument', '/blogg', '/blogg/[slug]', '/resurser', '/social-media-kit'] },
  { href: '/om-oss', label: 'Om initiativet', paths: ['/om-oss'] },
  { href: '/bli-medlem', label: 'Var med från början', paths: ['/bli-medlem', '/kontakt'] },
];

export default function MainLayout({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useRouter();
  const menuButton = useRef<HTMLButtonElement>(null);
  return <div className="fp-shell">
    <a className="fp-skip" href="#huvudinnehall">Till huvudinnehållet</a>
    <header className="fp-header">
      <nav className="fp-nav fp-wrap" aria-label="Huvudnavigation" onKeyDown={event => { if (event.key === 'Escape' && isMenuOpen) { setIsMenuOpen(false); menuButton.current?.focus(); } }}>
        <Link href="/" className="fp-brand" onClick={() => setIsMenuOpen(false)}><span aria-hidden="true"><Logo/></span><span>Fjärilspartiet</span></Link>
        <button type="button" ref={menuButton} className="fp-menu-toggle" aria-expanded={isMenuOpen} aria-controls="fp-nav-links" onClick={() => setIsMenuOpen(open => !open)}>{isMenuOpen ? 'Stäng' : 'Meny'} <span aria-hidden="true">{isMenuOpen ? '×' : '☰'}</span></button>
        <div id="fp-nav-links" className={`fp-nav-links${isMenuOpen ? ' fp-nav-open' : ''}`}>
          {navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)} className={`fp-nav-link${item.paths.includes(pathname) ? ' fp-nav-active' : ''}`} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>)}
        </div>
      </nav>
    </header>
    <div className="fp-status">Ett politiskt initiativ i fröstadiet · Inte antagen partipolitik. <Link href="/om-oss">Om nuläget</Link></div>
    <main id="huvudinnehall" tabIndex={-1} className="fp-main">{children}</main>
    <footer className="fp-footer"><div className="fp-wrap fp-footer-grid">
      <div><h2>Fjärilspartiet</h2><p>Hjälper Sverige att blomstra.<br/>Ett frö till ett politiskt parti.</p><Link href="/om-oss">Om initiativet och dess ursprung</Link></div>
      <div><h2>Fördjupning</h2><Link href="/dokument">Idébiblioteket</Link><Link href="/blogg">Bloggen</Link><Link href="/manifest">Ditt manifest</Link><Link href="/helhet">Samhällets samband</Link></div>
      <div><h2>Kontakt och resurser</h2><Link href="/kontakt">Kontakt och integritetsinformation</Link><Link href="/resurser">Resurser och verktyg</Link><Link href="/social-media-kit">Äldre delningsmaterial</Link><a href="https://github.com/BjornKennethHolmstrom/fjarilspartiet">Källkod</a></div>
      <p className="fp-footer-note">© {new Date().getFullYear()} Fjärilspartiet · Innehållet delas öppet under Creative Commons (CC BY-SA 4.0).</p>
    </div></footer>
  </div>;
}
