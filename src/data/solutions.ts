// Real implementations, grouped by the implementor that built them.
//
// Source: https://idempiere.org/solutions/ (checked 2026-11-28, 26 entries).
// Titles, industries, countries and notes follow that page; summaries are
// condensed from its descriptions. Implementor names match TRUST_ORGANIZATIONS
// in trustProof.ts where the company is listed there. Do not add entries that
// are not on the source page or confirmed by the implementor.
//
// The source's "Learn more" links point to WordPress pages that will not
// survive the migration, so they are intentionally not carried over.

export interface Solution {
  title: string;
  industry: string;
  country: string;
  summary: string;
  note?: string;
}

export interface Implementor {
  name: string;
  /**
   * Who they are, condensed from the implementor's "Top Maker" page on the old
   * site (the "Why is X listed here?" paragraph). Only set where that page
   * exists; those pages now redirect to this implementor's anchor.
   */
  about?: string;
  solutions: Solution[];
}

export const IMPLEMENTORS: Implementor[] = [
  {
    name: 'Logilite',
    about: 'Led by Deepak Pansheriya, who has contributed to iDempiere since its first release. Logilite brings more than 12 years of work on iDempiere, ADempiere and Compiere: complete business systems, replacing or integrating legacy software, and rescuing failed implementations. It works with sponsors to contribute core improvements and community plugins, and is recognized as a Top Maker of iDempiere.',
    solutions: [
      {
        title: 'Subscription and billing management',
        industry: 'ISP, SaaS',
        country: 'USA, India',
        summary: 'Subscription lifecycle with flexible billing, prorated invoicing, upgrades and downgrades, cancellations, and provisioning.',
      },
      {
        title: 'Medical billing aggregator platform',
        industry: 'Healthcare',
        country: 'USA',
        summary: 'Multi-provider billing with real-time claim status and automated file processing.',
      },
      {
        title: 'Digitization of a grocery wholesaler',
        industry: 'Distribution',
        country: 'UK',
        summary: 'One iDempiere platform replacing several systems: warehouse, logistics, CRM, route planning, a driver app, and telephony.',
      },
      {
        title: 'Hosted B2B e-commerce',
        industry: 'Grocery, nutraceuticals, cosmetics',
        country: 'USA, Germany, UK',
        summary: 'B2B webstore with bulk ordering, customer-specific pricing, a self-service portal, and promotions, integrated with the ERP.',
      },
      {
        title: 'Picking and packaging optimization',
        industry: 'E-commerce sellers',
        country: 'USA',
        summary: 'Warehouse module for right-size packaging, lower dimensional weight, multi-carton decisions, and label and carrier integration.',
      },
      {
        title: 'E-commerce platform integrations',
        industry: 'Fashion, retail, cosmetics, nutraceuticals',
        country: 'USA, Germany',
        summary: 'Magento, WooCommerce, and custom webstores connected to one source for inventory, finance, payments, shipping, and reconciliation.',
      },
      {
        title: 'Manufacturing digitization',
        industry: 'Cement, pharmaceutical, chemical',
        country: 'India, Singapore',
        summary: 'Multi-plant manufacturing with batch costing, cGMP workflows, and integrated quality management.',
      },
      {
        title: 'Real estate brokerage workflow',
        industry: 'Real estate',
        country: 'Canada',
        summary: 'Multi-party revenue sharing, escrow payments, layered commissions, and legal document workflows.',
      },
    ],
  },
  {
    name: 'S-Piere Technology Consultancy WLL',
    solutions: [
      {
        title: 'Healthcare ERP and billing',
        industry: 'Healthcare and rehabilitation',
        country: 'Bahrain, USA',
        summary: 'Patient, billing, and claims workflows with OpenEMR and 3CX, supporting ANSI X12 835 and 837 and CMS-1500.',
      },
      {
        title: 'Manufacturing and process ERP',
        industry: 'Perfume and chemical manufacturing',
        country: 'Bahrain, India',
        summary: 'MRP, costing, and workflow with batch traceability and BOM control.',
      },
      {
        title: 'Molding and accessories manufacturing',
        industry: 'Molding manufacturing',
        country: 'Austria',
        summary: 'MRP, mold maintenance, costing, packaging automation, and production traceability.',
      },
      {
        title: 'Retail and distribution ERP',
        industry: 'Retail and FMCG',
        country: 'Bahrain, India',
        summary: 'Sales and distribution with POS, loyalty management, and branch analytics, on REST APIs and multi-organization accounting.',
      },
      {
        title: 'iDempiere and 3CX bridge',
        industry: 'CRM and customer service',
        country: 'Bahrain, USA',
        summary: 'Plugin connecting iDempiere CRM with 3CX for click-to-call, call pop-ups, and synced call logs.',
      },
      {
        title: 'Analytics and reporting hub',
        industry: 'Analytics and data warehousing',
        country: 'Bahrain, USA',
        summary: 'Snowflake, dbt, and Tableau on top of iDempiere for KPIs, dashboards, and automated ETL.',
      },
    ],
  },
  {
    name: 'dev&Co',
    solutions: [
      {
        title: 'Cut and bend rebar ERP',
        industry: 'Steel and civil construction',
        country: 'Brazil',
        summary: 'Open source ERP for rebar cutting and bending: quoting, project planning, machine integration (BVBS), production, and logistics.',
      },
      {
        title: 'Omnichannel wholesale and retail',
        industry: 'Wholesale and retail',
        country: 'Brazil',
        summary: 'Smart replenishment, cross-docking, inter-branch transfers, and multi-marketplace integration.',
      },
      {
        title: 'Logistics dashboard and mobile app',
        industry: 'Logistics and transport',
        country: 'Brazil',
        summary: 'A ZK dashboard and a Flutter mobile app over the REST API for collections, deliveries, and tracking.',
      },
    ],
  },
  {
    name: 'TGI – Techniques Gestion Informatique',
    about: 'TGI builds ready-to-use business software on iDempiere for insurance claims adjusters, law firms and other businesses. Nicolas Micoud has led its contributions to the project since iDempiere launched, making TGI a leading iDempiere developer in France. Recognized as a Top Maker of iDempiere.',
    solutions: [
      {
        title: 'Claims management framework',
        industry: 'Insurance and claims',
        country: 'France',
        summary: 'SaaS claims management for public adjusters, surveyors, and investigators, integrated with Alfresco and Nextcloud.',
      },
      {
        title: 'French accounting compliance',
        industry: 'Services',
        country: 'France',
        summary: 'French GAAP reporting, where registering a document generates its accounting entries automatically.',
      },
      {
        title: 'Multi-currency project management',
        industry: 'B2B services',
        country: 'UK, USA',
        summary: 'Back office for projects across currencies, with a supplier billing portal and a Making Tax Digital VAT plugin.',
      },
    ],
  },
  {
    name: 'BX Service GmbH',
    solutions: [
      {
        title: 'Beverage dealers ERP',
        industry: 'Beverage distribution',
        country: 'Germany',
        summary: 'Standard iDempiere with open source plugins for route planning, logistics, accounting, BI, kanban, maps, and ZUGFeRD e-invoicing.',
        note: 'Running for 10+ years in production',
      },
      {
        title: 'Industrial and dangerous goods packaging',
        industry: 'B2B and public sector',
        country: 'Germany',
        summary: 'The full cycle from BOM and production scheduling to sales, purchasing, commissions, reporting, and DATEV integration.',
      },
    ],
  },
  {
    name: 'Quality Systems and Solutions',
    solutions: [
      {
        title: 'Trademark and patent services ERP',
        industry: 'Legal services and IP',
        country: 'Colombia',
        summary: 'Electronic invoicing, debit and credit notes, lawyer time tracking, procedures, inventory, and accounting.',
        note: 'In use since 2010',
      },
      {
        title: 'Multinational publishing order management',
        industry: 'Publishing and media',
        country: 'Colombia',
        summary: 'Order management for up to 40,000 customers, integrated with SAP, payments, carriers, call center complaints, and Power BI.',
      },
    ],
  },
  {
    name: 'Zuellig Industrial',
    about: 'Represented by Michael Powacht, who came from more than 20 years of commercial ERP implementations (SAP, Oracle) and became an iDempiere advocate and sponsor in 2016 while implementing it for Zuellig Industrial: a multi-country, multi-organization, multi-currency business with several ledgers. His team helps organizations in Thailand evaluate and implement iDempiere, including local accounting and tax requirements. Recognized as a Top Maker of iDempiere.',
    solutions: [
      {
        title: 'Importer and outsourced manufacturing procurement',
        industry: 'Wholesale and retail',
        country: 'Thailand',
        summary: 'Import costs (taxes, freight, insurance) allocated to products under GAAP, plus procurement for outsourced manufacturing.',
      },
      {
        title: 'E-commerce integration platform',
        industry: 'B2B and B2C e-commerce',
        country: 'Thailand',
        summary: 'WooCommerce, Shopee, and Lazada connected through open APIs to automate product and sales order creation.',
      },
    ],
  },
];

export const SOLUTION_COUNT = IMPLEMENTORS.reduce((n, i) => n + i.solutions.length, 0);
