// MR-7D: retained module and prop contract; historical presentation is paused.
import type { LucideIcon } from 'lucide-react';
import LegacyEconomicNotice from './LegacyEconomicNotice';

interface ListItem {
  icon?: LucideIcon;
  text: string;
}

interface SectionContent {
  title: string;
  description?: string;
  status?: string; // New: status field
  items: ListItem[];
  link?: {
    text: string;
    action?: string;
    url?: string;
    href?: string; // New: direct href for links
  };
}

interface ContentSectionProps {
  id: string;
  title: string;
  contents: SectionContent[];
  className?: string;
}

export default function ContentSection({ className = '' }: ContentSectionProps) {
  return <LegacyEconomicNotice className={className} />;
}
