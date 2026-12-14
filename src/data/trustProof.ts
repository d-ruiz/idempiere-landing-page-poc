import type { ImageMetadata } from 'astro';
import { YEARS_ACTIVE } from './project';
import { STABLE } from './releases';
import { FALLBACK_DOWNLOAD_COUNTRIES } from '../lib/sourceforge';

import adaxa from '../assets/logos/adaxa.png';
import bxService from '../assets/logos/bx-service.png';
import chuckBoecking from '../assets/logos/chuck-boecking.png';
import cloudempiere from '../assets/logos/cloudempiere.png';
import devco from '../assets/logos/devco.svg';
import globalqss from '../assets/logos/globalqss.jpg';
import jpiere from '../assets/logos/jpiere.png';
import logilite from '../assets/logos/logilite.png';
import reka from '../assets/logos/reka.png';
import tgi from '../assets/logos/tgi.png';
import trekGlobal from '../assets/logos/trek-global.jpg';
import upalicha from '../assets/logos/upalicha.png';
import zuellig from '../assets/logos/zuellig.png';

// Circular flags, vendored from circle-flags. See src/assets/flags/README.md for
// why these are files and not emoji.
import flagAU from '../assets/flags/au.svg';
import flagBR from '../assets/flags/br.svg';
import flagCO from '../assets/flags/co.svg';
import flagDE from '../assets/flags/de.svg';
import flagFR from '../assets/flags/fr.svg';
import flagID from '../assets/flags/id.svg';
import flagIN from '../assets/flags/in.svg';
import flagJP from '../assets/flags/jp.svg';
import flagRU from '../assets/flags/ru.svg';
import flagSK from '../assets/flags/sk.svg';
import flagTH from '../assets/flags/th.svg';
import flagUS from '../assets/flags/us.svg';

export interface TrustStat {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export interface Organization {
  name: string;
  country: string | null;
  flag: ImageMetadata | null; // one circular flag; an org spanning countries picks its base
  logo: ImageMetadata;
}

// Sources: median deployment and contributed back come from the 2025 iDempiere
// community survey (survey-3046528.xlsx), 88 valid respondents. Countries comes
// from SourceForge download stats of the stable release: the value here is the
// fallback, and TrustCommunity.astro replaces it with the live count at build.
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
    value: String(FALLBACK_DOWNLOAD_COUNTRIES),
    label: 'Countries downloading iDempiere',
    sublabel: `iDempiere ${STABLE.version.replace(/^v/, '')} downloads since release, via SourceForge`,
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
// and to contribute the most back to the project, not the full list. The
// section renders that caveat in its own copy, so keep the two in agreement:
// an org that does not regularly contribute back does not belong here.
//
// Every entry carries a real logo. An organization without one does not belong
// here: there is no monogram or initials fallback any more, so adding an org
// means adding its asset to src/assets/logos first.
export const TRUST_ORGANIZATIONS: Organization[] = [
  { name: 'Trek Global', country: 'USA', flag: flagUS, logo: trekGlobal },
  { name: 'JPiere', country: 'Japan', flag: flagJP, logo: jpiere },
  { name: 'BX Service GmbH', country: 'Germany', flag: flagDE, logo: bxService },
  { name: 'Chuck Boecking Academy', country: 'USA', flag: flagUS, logo: chuckBoecking },
  { name: 'Adaxa', country: 'Australia', flag: flagAU, logo: adaxa },
  { name: 'dev&Co', country: 'Brazil', flag: flagBR, logo: devco },
  { name: 'Cloudempiere', country: 'Slovakia', flag: flagSK, logo: cloudempiere },
  { name: 'Logilite', country: 'India', flag: flagIN, logo: logilite },
  { name: 'U Palicha', country: 'Russia', flag: flagRU, logo: upalicha },
  { name: 'Zuellig Industrial', country: 'Thailand', flag: flagTH, logo: zuellig },
  { name: 'Quality Systems and Solutions', country: 'Colombia', flag: flagCO, logo: globalqss },
  { name: 'TGI – Techniques Gestion Informatique', country: 'France', flag: flagFR, logo: tgi },
  { name: 'Reka Estu Digital', country: 'Indonesia', flag: flagID, logo: reka },
];
