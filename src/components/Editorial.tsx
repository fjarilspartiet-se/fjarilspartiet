import Link from 'next/link';
import type { ReactNode } from 'react';
import SEO from './SEO';
import MainLayout from '../layouts/MainLayout';

export function EditorialPage({ title, description, canonical, children }: { title: string; description: string; canonical: string; children: ReactNode }) {
  return <><SEO title={title} description={description} canonical={canonical} /><MainLayout><div className="fp-editorial">{children}</div></MainLayout></>;
}

export function Intro({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return <section className="fp-intro"><div className="fp-wrap fp-reading"><p className="fp-kicker">{eyebrow}</p><h1>{title}</h1><div className="fp-lead">{children}</div></div></section>;
}

export function Section({ title, children, tone = 'paper', id }: { title: string; children: ReactNode; tone?: 'paper' | 'warm' | 'green'; id?: string }) {
  return <section id={id} className={`fp-section fp-${tone}`}><div className="fp-wrap"><h2>{title}</h2>{children}</div></section>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="fp-textlink">{children} <span aria-hidden="true">→</span></Link>;
}

export function Action({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <Link href={href} className={secondary ? 'fp-action fp-action-secondary' : 'fp-action'}>{children}</Link>;
}

export function TopicCard({ title, children, href, linkLabel = 'Läs vidare', number }: { title: string; children: ReactNode; href: string; linkLabel?: string; number?: string }) {
  return <article className="fp-topic">{number && <span className="fp-number" aria-hidden="true">{number}</span>}<h3>{title}</h3><div className="fp-topic-copy">{children}</div><TextLink href={href}>{linkLabel}</TextLink></article>;
}
