import Link from 'next/link';

// MR-7D: former model graphics are preserved in Git history and the revision archive.
// This replacement deliberately exposes no unverified numbers or effect claims.
export default function LegacyEconomicNotice({ className = '' }: { className?: string }) {
  return <aside className={`fp-topic ${className}`}>
    <h3>Historisk modellillustration</h3>
    <p>Den äldre presentationen är pausad. Belopp, finansieringskällor och effekter var antaganden, inte aktuella reformförslag eller verifierade resultat.</p>
    <Link href="/forslag?tab=ekonomi">Aktuella reformalternativ</Link><br/>
    <Link href="/dokument?doc=str-252">Monetär rådighet och ekonomiska institutioner</Link>
  </aside>;
}
