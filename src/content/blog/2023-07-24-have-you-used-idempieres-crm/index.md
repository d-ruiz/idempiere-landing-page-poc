---
title: "Have you used iDempiere’s CRM?"
slug: "2023/07/24/have-you-used-idempieres-crm"
date: 2023-07-24
updated: 2023-07-24
author: "Henry Manas"
categories: ["iDempiere bloggers","iDempiere Gotcha"]
tags: ["community contributions","community-driven open source","communitypoweredenterprise","CRM","free open source erp","idempiere"]
excerpt: "iDempiere is not only an Open Source ERP. It is also an open Source CRM as well. The CRM component of iDempiere is the overlooked little brother and rarely mentioned feature of iDempiere. The main…"
cover: "./cover.jpg"
coverAlt: ""
wpId: 2923
---

iDempiere is not only an Open Source ERP.   It is also an open Source CRM as well. The CRM component of iDempiere is the overlooked little brother and rarely mentioned feature of iDempiere. The main page of the community site equally defines the CRM together with the ERP: 

_“Founded in 2011 iDempiere is a powerful, Tier II, open-source **ERP/CRM/SCM** system supported by a skilful community … “_

iDempiere CRM has the most important features of a classic CRM – Leads, Activities and Opportunities. Admittedly, the iDempiere CRM is not Sales Force nor Microsoft Dynamics. It lacks the features that will make it a more dynamic CRM that can track customer behavior in the entire marketing/sales cycle.   However, there are many alternatives and workarounds that can make the iDempiere CRM more dynamic. We can customize the ERP to improve features such as forecasting and analytics.  We can also integrate the CRM  with an intelligence tool such as Metabase to get more dashboard metrics and improve customer management.  

Are you an entrepreneur, consultant or developer interested in testing the CRM feature? If so, you might need to tweak a few windows to complete the CRM process. Specifically, you might need to update the application dictionary to allow the Sales Opportunity to insert new Quotes/Orders. The following might be able to help you in completing any Sales Opportunity records:

1.  Set the Sales Opportunity|Quote Order tab Insert Record = “Y”.
2.  Set the Sales Opportunity|Quote Order|C\_BPartner\_ID field  default to “@0|C\_BPartnerID@”
3.  Sales Opportunity|Quote Order|C\_DocTypeTarget Update Reference to Overwrite; Update Reference to “C\_DocType”; Dynamic Validation = “C\_DocType Orders”. 
4.  Set Sales Opportunity|Orderline tab Insert Record =”Y”.
5.  Set Sales Opportunity|Orderline tab|C\_BPartner\_ID default logic to “@C\_BPartnerID@”.  
6.  Set Sales Opportunity|Orderline tab|Order default logic to “@1|C\_Order\_ID@”
7.  Set Sales Opportunity|Orderline tab|AD\_Org\_ID field default logic to “@0|AD\_Org\_ID@”.

This may not be the only solution for the Sales Opportunity window.  However, updating the Application Dictionary was the easiest solution to proceed with what I wanted done. If you’ve encountered some issues with CRM, made some fixes or have extensive experience using the iDempiere CRM, feel free to comment on your solutions/updates in the comment section.
