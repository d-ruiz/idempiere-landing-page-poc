// Real implementations, grouped by the implementor that built them.
//
// Source: https://idempiere.org/solutions/ (checked 2026-11-28, 26 entries).
// Titles, industries, countries and notes follow that page; summaries are
// condensed from its descriptions. Implementor names match TRUST_ORGANIZATIONS
// in trustProof.ts where the company is listed there. Do not add entries that
// are not on the source page or confirmed by the implementor.
//
// Images are the previews from the same page, downloaded into
// src/assets/solutions by scripts/fetch-solution-images.mjs. They are
// decorative: the card title next to each one says what it shows.
//
// /about/solutions shuffles the cards in the browser on every load, as the old
// page did, so no implementor is always listed first. Order here does not
// matter.
//
// The source's "Learn more" links point to WordPress pages that will not
// survive the migration, so they are intentionally not carried over.

import imgSubscriptionBilling from '../assets/solutions/subscription-billing.png';
import imgMedicalBilling from '../assets/solutions/medical-billing.jpg';
import imgGroceryWholesaler from '../assets/solutions/grocery-wholesaler.jpg';
import imgB2bEcommerce from '../assets/solutions/b2b-ecommerce.png';
import imgPickingPackaging from '../assets/solutions/picking-packaging.jpg';
import imgEcommerceIntegrations from '../assets/solutions/ecommerce-integrations.jpg';
import imgManufacturingDigitization from '../assets/solutions/manufacturing-digitization.jpg';
import imgRealEstate from '../assets/solutions/real-estate.jpg';
import imgHealthcareErp from '../assets/solutions/healthcare-erp.png';
import imgProcessManufacturing from '../assets/solutions/process-manufacturing.png';
import imgMoldingManufacturing from '../assets/solutions/molding-manufacturing.png';
import imgRetailDistribution from '../assets/solutions/retail-distribution.png';
import img3cxBridge from '../assets/solutions/3cx-bridge.png';
import imgAnalyticsHub from '../assets/solutions/analytics-hub.png';
import imgRebarErp from '../assets/solutions/rebar-erp.jpg';
import imgOmnichannelRetail from '../assets/solutions/omnichannel-retail.jpg';
import imgLogisticsDashboard from '../assets/solutions/logistics-dashboard.jpg';
import imgClaimsManagement from '../assets/solutions/claims-management.jpg';
import imgFrenchAccounting from '../assets/solutions/french-accounting.png';
import imgMultiCurrencyProjects from '../assets/solutions/multi-currency-projects.jpg';
import imgBeverageDealers from '../assets/solutions/beverage-dealers.png';
import imgIndustrialPackaging from '../assets/solutions/industrial-packaging.jpg';
import imgTrademarkPatents from '../assets/solutions/trademark-patents.jpg';
import imgPublishingOrders from '../assets/solutions/publishing-orders.jpg';
import imgImporterProcurement from '../assets/solutions/importer-procurement.png';
import imgEcommercePlatformTh from '../assets/solutions/ecommerce-platform-th.png';

export interface Solution {
  title: string;
  industry: string;
  country: string;
  summary: string;
  /** Preview image from the old solutions page. */
  image: ImageMetadata;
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
        image: imgSubscriptionBilling,
        industry: 'ISP, SaaS',
        country: 'USA, India',
        summary: 'Subscription lifecycle with flexible billing, prorated invoicing, upgrades and downgrades, cancellations, and provisioning.',
      },
      {
        title: 'Medical billing aggregator platform',
        image: imgMedicalBilling,
        industry: 'Healthcare',
        country: 'USA',
        summary: 'Multi-provider billing with real-time claim status and automated file processing.',
      },
      {
        title: 'Digitization of a grocery wholesaler',
        image: imgGroceryWholesaler,
        industry: 'Distribution',
        country: 'UK',
        summary: 'One iDempiere platform replacing several systems: warehouse, logistics, CRM, route planning, a driver app, and telephony.',
      },
      {
        title: 'Hosted B2B e-commerce',
        image: imgB2bEcommerce,
        industry: 'Grocery, nutraceuticals, cosmetics',
        country: 'USA, Germany, UK',
        summary: 'B2B webstore with bulk ordering, customer-specific pricing, a self-service portal, and promotions, integrated with the ERP.',
      },
      {
        title: 'Picking and packaging optimization',
        image: imgPickingPackaging,
        industry: 'E-commerce sellers',
        country: 'USA',
        summary: 'Warehouse module for right-size packaging, lower dimensional weight, multi-carton decisions, and label and carrier integration.',
      },
      {
        title: 'E-commerce platform integrations',
        image: imgEcommerceIntegrations,
        industry: 'Fashion, retail, cosmetics, nutraceuticals',
        country: 'USA, Germany',
        summary: 'Magento, WooCommerce, and custom webstores connected to one source for inventory, finance, payments, shipping, and reconciliation.',
      },
      {
        title: 'Manufacturing digitization',
        image: imgManufacturingDigitization,
        industry: 'Cement, pharmaceutical, chemical',
        country: 'India, Singapore',
        summary: 'Multi-plant manufacturing with batch costing, cGMP workflows, and integrated quality management.',
      },
      {
        title: 'Real estate brokerage workflow',
        image: imgRealEstate,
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
        image: imgHealthcareErp,
        industry: 'Healthcare and rehabilitation',
        country: 'Bahrain, USA',
        summary: 'Patient, billing, and claims workflows with OpenEMR and 3CX, supporting ANSI X12 835 and 837 and CMS-1500.',
      },
      {
        title: 'Manufacturing and process ERP',
        image: imgProcessManufacturing,
        industry: 'Perfume and chemical manufacturing',
        country: 'Bahrain, India',
        summary: 'MRP, costing, and workflow with batch traceability and BOM control.',
      },
      {
        title: 'Molding and accessories manufacturing',
        image: imgMoldingManufacturing,
        industry: 'Molding manufacturing',
        country: 'Austria',
        summary: 'MRP, mold maintenance, costing, packaging automation, and production traceability.',
      },
      {
        title: 'Retail and distribution ERP',
        image: imgRetailDistribution,
        industry: 'Retail and FMCG',
        country: 'Bahrain, India',
        summary: 'Sales and distribution with POS, loyalty management, and branch analytics, on REST APIs and multi-organization accounting.',
      },
      {
        title: 'iDempiere and 3CX bridge',
        image: img3cxBridge,
        industry: 'CRM and customer service',
        country: 'Bahrain, USA',
        summary: 'Plugin connecting iDempiere CRM with 3CX for click-to-call, call pop-ups, and synced call logs.',
      },
      {
        title: 'Analytics and reporting hub',
        image: imgAnalyticsHub,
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
        image: imgRebarErp,
        industry: 'Steel and civil construction',
        country: 'Brazil',
        summary: 'Open source ERP for rebar cutting and bending: quoting, project planning, machine integration (BVBS), production, and logistics.',
      },
      {
        title: 'Omnichannel wholesale and retail',
        image: imgOmnichannelRetail,
        industry: 'Wholesale and retail',
        country: 'Brazil',
        summary: 'Smart replenishment, cross-docking, inter-branch transfers, and multi-marketplace integration.',
      },
      {
        title: 'Logistics dashboard and mobile app',
        image: imgLogisticsDashboard,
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
        image: imgClaimsManagement,
        industry: 'Insurance and claims',
        country: 'France',
        summary: 'SaaS claims management for public adjusters, surveyors, and investigators, integrated with Alfresco and Nextcloud.',
      },
      {
        title: 'French accounting compliance',
        image: imgFrenchAccounting,
        industry: 'Services',
        country: 'France',
        summary: 'French GAAP reporting, where registering a document generates its accounting entries automatically.',
      },
      {
        title: 'Multi-currency project management',
        image: imgMultiCurrencyProjects,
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
        image: imgBeverageDealers,
        industry: 'Beverage distribution',
        country: 'Germany',
        summary: 'Standard iDempiere with open source plugins for route planning, logistics, accounting, BI, kanban, maps, and ZUGFeRD e-invoicing.',
        note: 'Running for 10+ years in production',
      },
      {
        title: 'Industrial and dangerous goods packaging',
        image: imgIndustrialPackaging,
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
        image: imgTrademarkPatents,
        industry: 'Legal services and IP',
        country: 'Colombia',
        summary: 'Electronic invoicing, debit and credit notes, lawyer time tracking, procedures, inventory, and accounting.',
        note: 'In use since 2010',
      },
      {
        title: 'Multinational publishing order management',
        image: imgPublishingOrders,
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
        image: imgImporterProcurement,
        industry: 'Wholesale and retail',
        country: 'Thailand',
        summary: 'Import costs (taxes, freight, insurance) allocated to products under GAAP, plus procurement for outsourced manufacturing.',
      },
      {
        title: 'E-commerce integration platform',
        image: imgEcommercePlatformTh,
        industry: 'B2B and B2C e-commerce',
        country: 'Thailand',
        summary: 'WooCommerce, Shopee, and Lazada connected through open APIs to automate product and sales order creation.',
      },
    ],
  },
];

export const SOLUTION_COUNT = IMPLEMENTORS.reduce((n, i) => n + i.solutions.length, 0);
