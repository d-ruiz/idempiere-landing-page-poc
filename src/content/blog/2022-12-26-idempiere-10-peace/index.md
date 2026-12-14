---
title: "iDempiere 10 “Peace”"
slug: "2022/12/26/idempiere-10-peace"
date: 2022-12-26
updated: 2023-01-11
author: "Diego Ruiz"
categories: ["Community events"]
tags: ["community contributions","community-driven open source","communitypoweredenterprise","free open source erp","idempiere","open source community","oss community","people of idempiere"]
excerpt: "iDempiere 10 “Peace” is here. The 10th release is a big milestone for the project and you chose a great name that communicates what this community is about. A diverse community working together in…"
cover: "./cover.jpg"
coverAlt: ""
wpId: 2562
---

![](./release_idempiere_peace-1024x722.jpg)

---

iDempiere 10 “Peace” is here. The 10th release is a big milestone for the project and you chose a great name that communicates what this community is about. A diverse community working together in peace towards a greater goal.

“Peace” brings a better system. Bug fixes, performance improvements, and usability features. Inside iDempiere 10 you’ll interact with enhancements that make iDempiere user-friendlier and even more customizable to push your customization boundaries even further. [Download it now](/download/)!

Implementors and companies using iDempiere should upgrade as soon as possible to take full advantage of the many stability, performance, and usability enhancements. Furthermore, iDempiere “Peace” is now the officially long-term supported version, meaning, that any important bugs and issues found will be fixed.

---

## What’s new?

### Dashboard Improvements

The dashboard has been improved in many ways in this release. Now you can arrange the [dashboard gadgets into rows](https://docs.idempiere.org/docs/new-features/v10/dashboard-row-orientation) (not only columns) with drag-and-drop using the mouse. This gives a lot of flexibility on how to organize the home dashboard. Additionally, you can now add dashboard [content as a goal indicator](https://docs.idempiere.org/docs/new-features/v10/dashboard-content-goal-indicator) and even [show status line messages as a dashboard widget](https://docs.idempiere.org/docs/new-features/v10/status-line-as-dashboard-widget) to display important KPIs without writing a single line of code.

![](./1000px-row-orientation_example.png)

### Attach Files using Drag and Drop

Now you can attach files on any record with drag and drop.

![](./draganddrop.gif)

### Label Feature

This feature allows users to [assign metadata (labels)](https://docs.idempiere.org/docs/new-features/v10/label-feature) to any iDempiere record. These labels can help users manage, identify, organize, search for, and filter entities. They can be used to add more context to records or to categorize them by purpose, department, team, owner, environment, or any other criteria. Users should be able to add, change, or remove labels. Records may have none, one or more labels:

![](./toolbaricon.png)

### Date Range Component

This feature introduces a new UI component that allows the user to select date ranges more effectively. The component can be used in various parts of the system. Mainly: windows, report and process, forms, and info windows.

![](./screencast_for_date_range_picker-1024x540.gif)

### Ask For Secret Input Within Process

In iDempiere 2.1, the functionality to [ask the user for input within a process](https://docs.idempiere.org/docs/new-features/v2.1/ask-input-within-process) was added. This development extends that feature and allows the system to [ask for a secret input](https://docs.idempiere.org/docs/new-features/v10/ask-for-secret-input-within-process) (f.i. A password or a TAN), obfuscating the characters that the user types in.

![](./secretinputgif.gif)

### Delete Record with Confirmation Logic

This feature creates an extra step when deleting important records. To avoid deleting something important by mistake, you can now configure a parameterizable [delete confirmation logic](https://docs.idempiere.org/docs/new-features/v10/delete-record-with-confirmation-logic).

![](./1000px-deleteconfirm-logic-value-invalidanswer.png)

### More about the new iDempiere 10 improvements

These are just some of the [many improvements](https://docs.idempiere.org/docs/new-features/v10) included in the new version:

#### Copy print format with a new dialogue

Avoid creating random print formats. Instead [copy it directly from the report viewer](https://docs.idempiere.org/docs/new-features/v10/copy-print-format-with-dialog). The new dialogue asks for a new print format name (validate new name existence, adding timestamp if necessary).

#### Report Drill Assistant

Now you can define [drill rules for reports](https://docs.idempiere.org/docs/new-features/v10/drill-assistant-enhancements). So the users are allowed to run new reports with predefined parameters by the drill assistant. For instance, a user can open the Storage Per Report Report, he identifies a specific product which has Idle storage qty and wants to analyse sales history. All he needs to do is click on the product column and start Drill Assistant.

#### Configurable print filename

Now you can [configure a human-readable print file name](https://docs.idempiere.org/docs/new-features/v10/make-print-filename-configurable). No more meaningless names for your reports.

#### Styles on HTML report columns

This feature allows you to add [CSS styles to single HTML report cells](https://docs.idempiere.org/docs/new-features/v10/styles-on-html-report-columns) to make your reports highlight what you find important.

#### Tabular Report Re-Run

Until now, tabular reports are always opened in a new tab – this may lead to having many tabs open at any given point. [This enhancement](https://docs.idempiere.org/docs/new-features/v10/tabular-report-re-run-enhancements) allows you to display the reports in the current tab.

#### Auto-save changes

Implements [auto-save options](https://docs.idempiere.org/docs/new-features/v10/auto-save-current-tab-changes). When modifying a record you can choose if the changes should be saved automatically for every field or tab.

#### New Multiple Selection List Editor

Selecting items from a multiple-selection list field can be time-consuming, especially if you want to order them properly. To resolve this, a [new editor has been added](http://NF10_Wizard_for_Chosen_Multiple_Selection_List_editor); it can be opened by right-clicking on the field and selecting “Assistant”.

#### Negate parameters on processes and reports

When running processes, you always had the option to select which parameters to filter. Now, you can also select those parameters that [do not want to be included in that filter](https://docs.idempiere.org/docs/new-features/v10/negate-option-for-chosen-multiple-component-parameter). For instance, all document types except for AP Payments.

#### Deductible And Non-Deductible Input Tax

This enhancement supports for [https://techconcepthub.com/deductible-tax-and-non-deductible-tax/](https://techconcepthub.com/deductible-tax-and-non-deductible-tax/) to be able to set [taxes that are non-deductible](https://docs.idempiere.org/docs/new-features/v10/deductible-and-non-deductible-input-tax).

#### New Bank/Cash Transfer Document

This creates the from and to payments automatically when [transferring from one bank to another](https://docs.idempiere.org/docs/new-features/v10/bankcash-transfer-document).

#### Fixed Price Discount

Enhance discount schema to support the [setting of fixed unit price for each discount break point](https://docs.idempiere.org/docs/new-features/v10/add-fixed-price-discount-support-to-discount-schema).

#### Others

-   Implement a new [tax lookup interface](https://docs.idempiere.org/docs/new-features/v10/order-and-invoice-tax-lookup-interface) to allow plugins to override the relation between bp/location/product and tax code without changing the core.
-   [Flat View Menu Tree Enhancement](https://docs.idempiere.org/docs/new-features/v10/flat-view-menu-tree-enhancements)
-   [Tenant Time Zone For Cron Scheduler](https://docs.idempiere.org/docs/new-features/v10/tenant-time-zone-for-cron-scheduler): Add an option to support the scheduling of a cron pattern scheduler with tenant time zone instead of server time zone.
-   [Workflow EMail Notification Enhancements](https://docs.idempiere.org/docs/new-features/v10/workflow-email-notification-enhancements): Make attachment of PDF document to Workflow EMail Notification optional.
-   [Consider prepared shipments as no longer available](https://docs.idempiere.org/docs/new-features/v10/consider-prepared-shipments-as-no-longer-available)
-   Generate Invoice (manual) and Generate Shipment (manual) moved to Info Windows
-   [Configurable Cache Size Per Table](https://docs.idempiere.org/docs/new-features/v10/configurable-cache-size-per-table)
-   [Define DB views with DISTINCT](https://docs.idempiere.org/docs/new-features/v10/define-db-views-with-distinct)
-   Connection pool library replaced with [HikariCP](https://docs.idempiere.org/docs/new-features/v10/hikaricp-connection-pool)
-   [Sync Print Format Items](https://docs.idempiere.org/docs/new-features/v10/synchronize-print-format-items)

## Play with iDempiere 10

See iDempiere 10 in action! Open one of our [test servers](/download/try/) and try one of the many new features before you decide to upgrade your system.

---

## The iDempiere 10 “Peace” Release Squad

This project wouldn’t be possible without the effort of its amazing community. To see a list of the top organizations behind iDempiere, please visit our [organizations’ page](/community/organizations/). The group of people listed below tirelessly supported the release thought-out the year:

**Release Lead:** [Carlos Ruiz](/blog/2021/01/12/december-2020-hero-i/)

**Core-Dev team:** Carlos Ruiz and [Heng Sin Low](/blog/2021/01/12/idempiere-hero-of-the-month-of-december-2020-part-ii/)

**UX/UI Contributors:** [Norbert Bede](/blog/2020/09/23/augusthero2020/), [Nicolas Micoud](/blog/2020/09/23/mayhero2020/), [Diego Ruiz](/blog/2020/03/20/marchhero2020/)

**Marketing & Communication:** Diego Ruiz, [Eugene Barg](/blog/2020/04/20/hero-of-april-2020/), [Chuck Boecking](/blog/2022/03/21/idempiere-hero-of-the-month-february-2022/), [Vanessa Castro](/blog/2020/11/28/octoberhero2020/)

**Documentation Leader:** Chuck Boecking

**Accounting Leader:** [Steven Sackett](/blog/2022/11/22/idempiere-hero-of-the-month-october-2022/)

**Core contributors:** Alan Lescano, [Anozi Mada](/blog/2022/02/28/idempiere-hero-of-the-month-january-2022/), [Deepak Pansheriya](/blog/2020/02/20/hero-of-february-2020/), Diego Ruiz, [Elaine Tan](/blog/2022/09/21/idempiere-hero-of-the-month-august-2022/), Freddy Heredia, gsjeffen, [Jasper Siepkes](/blog/2022/10/19/idempiere-hero-of-the-month-september-2022/), Fr Jeremy Krieg, [Igor Pojzl](/blog/2021/07/01/idempiere-hero-of-the-month-may-2021/), [Layda Salas](/blog/2022/04/27/idempiere-hero-of-the-month-march-2022/), [Marco Longo](/blog/2022/08/01/idempiere-hero-of-the-month-june-2022/), Matheus Marcelino, [Murilo Torquato](/blog/2020/10/29/idempiere-hero-of-the-month-september-2020/), Nicolas Micoud, [Peter Takacs](/blog/2022/05/30/idempiere-hero-of-the-month-april-2022/), [Saulo Gil](/blog/2021/11/03/idempiere-hero-of-the-month-september-2021/), [Tony Snook](/blog/2021/12/21/idempiere-hero-of-the-month-november-2021/), Zuhri Utama

**DevOps:** [Orlando Curieles](/blog/2021/03/19/idempiere-hero-of-the-month-february-2021/), [Dirk Niemeyer](/blog/2022/02/04/idempiere-hero-of-the-month-december-2021/), Murilo Torquato, Marco Longo

**Release testers:** Andres Lopez, Anna Fadeeva, Albeddy Gomez, Diego Ruiz, Chuck Boecking, Carlos Ruiz, [Martin Schönbeck](/blog/2021/04/30/idempiere-hero-of-the-month-march-2021/)

**Development Sponsorship:** [Thomas Bayen](/blog/2021/07/30/idempiere-hero-of-the-month-june-2021/), [Michael Powacht](/blog/2022/08/22/idempiere-hero-of-the-month-july-2022/), Norbert Bede, Leszek Bober, Chuck Boecking

**Donors:** [Hideaki Hagiwara](/blog/2020/09/23/julyhero2020/), Eugene Barg, Chuck Boecking, Geoffroy Perdu, Murilo H Torquato, Marco Longo, Bret Stern, Gaurav Sontakke, Adam Sawtell, [Fernando Saavedra](/blog/2021/08/30/idempiere-hero-of-the-month-july-2021/), Surya Sentosa

**And many others who contributed in different ways:**

```
Andreas Sumerauer - Elio - Luis Amesty - Marcos Favaretto - Phil Barnett - Ricardo Santana - Peter Shepetko - Antonio Patarozzi - Flemming Birch - greatthinky - Hiep Lq - Jorge Ojeda - Jorge Pinero - Markus Bozem - Sieg02 - Lukas Heidbreder  - Denis González - Habib Salhi - Haient - Jesus Castillo - Jose Francisco - Vassili Kouleshov - bobandyou - Yogan Naidoo - Frank Wolf - Kanat Mergenbayev - Ken Longnan - Muhammad Rizwan Anwar - Dixon Jose Martinez Alvarez - Eko Effriyatna - gengohub - Akshara Romesh - Chen Jiang - Duman Zhunissov - Edilson Neto - Flemming Birch - Flo Boj - Jefferson Dalfre - Kanat Mergenbayev - siberiumit - yuanaw -  Hafidh Soeriawinata - Anna Smirnova - Abraham Sulaeman - Armen Hovhannisyan - Burhani Adam S. Kom - Gabriel Vila - Victor Suárez - Patric Massing - Rudy Kurniawan - Alejandro Guerra - Eduardo Gil - Solutions Ocean - Fabio Canella - Ray Lee - Sidinei Aparecido De Oliveira Junior - KiênDX - Daniel Tamm
```

iDempiere 10 would not have been possible without the contributions of many people around the world. Their asynchronous coordination to deliver hundreds of enhancements and fixes into a stable release is a testament to the power and capability of the iDempiere community.

Many thanks to all of the community volunteers who contribute to the [support forums](https://groups.google.com/g/idempiere) by answering questions from iDempiere users around the world.

If contributing to iDempiere appeals to you, please join us and get involved. Discover the different teams that come together to [make iDempiere](/community/get-involved/).

_This list is made manually, if you feel you should have been included please let us know!_
