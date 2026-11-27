export type Language = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface EditorialSection {
  id: string;
  layout: 'statement-left' | 'centered' | 'split-right-heading';
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  visualType: 'overview' | 'flow' | 'system';
}

export interface ProjectData {
  slug: string;
  indexLabel: string;
  name: LocalizedText;
  shortTagline: LocalizedText;
  category: LocalizedText;
  platform: LocalizedText;
  uiLanguage: LocalizedText;
  description: LocalizedText;
  accentHex: string;
  secondaryHex: string;
  surfaceMode: 'light' | 'mixed' | 'neo-brutal';
  highlights: LocalizedText[];
  flows: LocalizedText[];
  editorial: EditorialSection[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  accentHex: string;
}
