import { YEARS_ACTIVE } from './project';

export interface TrustStat {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export interface Organization {
  name: string;
  monogram: string;
  country: string | null;
  flag: string | null; // emoji flag(s), space-separated when an org spans multiple countries
  logoSrc?: string; // reserved for a future real-logo swap-in; unused today
}

// Source: 2025 iDempiere community survey (survey-3046528.xlsx), 88 valid respondents.
export const TRUST_STATS: TrustStat[] = [
  {
    id: 'years-active',
    // Derived from the founding year, not the survey, so it never goes stale.
    value: `${YEARS_ACTIVE}+`,
    label: 'Years active',
    sublabel: 'Continuously developed since the OSGi rewrite',
  },
  {
    id: 'countries',
    value: '36',
    label: 'Countries represented',
    sublabel: '2025 community survey, 88 respondents',
  },
  {
    id: 'median-deployment',
    value: '90',
    label: 'Median users, largest deployment',
    sublabel: 'Reported range: 10 to 40,000+ users',
  },
  {
    id: 'contributed-back',
    value: '65%',
    label: 'Have contributed back',
    sublabel: 'Code, plugins, or fixes, contributed at some point',
  },
];

// Source: idempiere.org/organizations, /solutions, /showcase (fetched 2026-07-03).
// This is a curated subset: the organizations known to use iDempiere the most
// and to contribute the most back to the project, not the full list.
export const TRUST_ORGANIZATIONS: Organization[] = [
  { name: 'Trek Global', monogram: 'TG', country: 'USA', flag: '🇺🇸' },
  { name: 'JPiere', monogram: 'JP', country: 'Japan', flag: '🇯🇵' },
  { name: 'BX Service GmbH', monogram: 'BX', country: 'Germany', flag: '🇩🇪' },
  { name: 'Chuck Boecking Academy', monogram: 'CB', country: 'USA', flag: '🇺🇸' },
  { name: 'Adaxa', monogram: 'AD', country: 'Australia', flag: '🇦🇺' },
  { name: 'dev&Co', monogram: 'DC', country: 'Brazil', flag: '🇧🇷' },
  { name: 'Cloudempiere', monogram: 'CE', country: 'Slovakia', flag: '🇸🇰' },
  { name: 'Logilite', monogram: 'LO', country: 'India', flag: '🇮🇳' },
  { name: 'U Palicha', monogram: 'UP', country: 'Russia', flag: '🇷🇺' },
  { name: 'Zuellig Industrial', monogram: 'ZI', country: 'Thailand', flag: '🇹🇭' },
  { name: 'Quality Systems and Solutions', monogram: 'QS', country: 'Colombia', flag: '🇨🇴' },
  { name: 'TGI – Techniques Gestion Informatique', monogram: 'TGI', country: 'France', flag: '🇫🇷' },
  { name: 'Reka Estu Digital', monogram: 'RE', country: 'Indonesia', flag: '🇮🇩' },
  { name: 'S-Piere Technology Consultancy WLL', monogram: 'SP', country: 'Bahrain · USA · India', flag: '🇧🇭 🇺🇸 🇮🇳' },
];
