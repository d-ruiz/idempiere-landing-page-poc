---
title: "iDempiere 11 “Synergy”"
slug: "2024/01/05/idempiere-11-synergy"
date: 2024-01-05
updated: 2024-01-31
author: "Diego Ruiz"
categories: ["Community events"]
tags: ["community contributions","community-driven open source","communitypoweredenterprise","free open source erp","idempiere","open source community","oss community","release","release 11"]
excerpt: "Say hello to iDempiere 11 “Synergy”. The 11th release is now available and will be the maintained version throughout 2024. Once again, the community has chosen an excellent name for this milestone.…"
cover: "./cover.jpg"
coverAlt: ""
wpId: 3064
---

![](./idempiere11.jpg)

---

Say hello to iDempiere 11 “Synergy”. The 11th release is now available and will be the maintained version throughout 2024. Once again, the community has chosen an excellent name for this milestone. Synergy within the iDempiere community plays a pivotal role in driving collaboration, innovation, and the overall success of the project. It amplifies the collective efforts of individuals, resulting in a more vibrant, productive, and impactful community-driven software development ecosystem.

Experience the power of “Synergy” – introducing a refined system with bug fixes, performance enhancements, and improved usability features. Inside iDempiere 11, you’ll discover a host of enhancements designed to make iDempiere more user-friendly and customizable, allowing you to expand your customization boundaries even further.

**Implementors and companies using iDempiere should upgrade as soon as possible to take full advantage of the many stability, performance, and usability enhancements.** Furthermore, iDempiere “Synergy” is now the officially long-term supported version, meaning, that any important bugs and issues found will be fixed.

[Download iDempiere 11 now](/download/)

---

## What’s new?

### Support Quick Info Widget for Info Windows

The [Quick Info widget](/blog/2022/11/17/quick-info-in-idempiere/) stands out as one of iDempiere’s best features. However, its power was limited to windows. With iDempiere 11, users will have the ability to [configure quick info widgets](https://docs.idempiere.org/docs/new-features/v11/support-quick-info-widget-for-info-windows) within Info Windows, extending the flexibility of Info Windows even more.

![](./quickinfoinfowindow-1024x519.png)

#### UUID Key Tables

The introduction of **UUID key tables is a game changer** for every implementation. Historically iDempiere has always required a primary key _TABLENAME\_ID_ on tables to support many features.

However, besides the unsupported features for non-ID tables, the integer \_ID key has some inconveniences such as:

-   A maximum value that isn’t sufficient for high-volume environments (max ID is 2.147.483.647).
-   The requirement for a sequence to generate consecutive numbers often causes performance bottlenecks, occasionally leading to undesired blocking and deadlocks.
-   UUIDs greatly simplify the maintenance of distributed environments, such as sharding databases, by eliminating the need to maintain sequences per tenant.
-   Replication becomes simpler since there is no requirement to manage ID collisions.
-   Using UUIDs eliminates the need of maintaining centralized IDs for official entries.
-   This capability allows the client to specify the ID, facilitating high volume inserts.
-   This facilitates databases to scale more effectively, supporting multi-write (multi-datacenter) master scenarios with decreased latency.

[UUID (Universally Unique Identifiers)](https://en.wikipedia.org/wiki/Universally_unique_identifier) are the standard solution to address these issues, and iDempiere has implemented UUIDs as alternative keys since version 1.0, but they have never been fully used.

Therefore, iDempiere 11 introduces the [capability to use the alternate UUID](https://docs.idempiere.org/docs/new-features/v11/support-for-pure-uuid-key-tables) key as a fully functional key for iDempiere tables.

#### Credit Management Factory

Different businesses follow different Credit Management practices for their customers. This oftens requires customizing the behaviour of Credit Management during implementation, especially when the default Credit Management features are not sufficient. _While it’s recommended to propose enhancements to the core if they have broad applicability, specific requirements tailored to a domain or business might not be suitable for inclusion in the core system._

In such cases, the Credit Manager factory service is here to help. It allows the implementor to override core behaviours related to Business Partner’s Credit Management and validation for Orders, Invoices, Payments, and Shipments. This [new service provides](https://docs.idempiere.org/docs/new-features/v11/credit-management-as-factory) the flexibility needed to adjust and tailor Credit Management processes according to specific business needs.

#### Inject Context Variables From Role

With iDempiere 11, you now have the capability to [define context variables to inject from a Role](https://docs.idempiere.org/docs/new-features/v11/inject-context-variables-from-role). For instance:

![](./01_inject_from_role-1024x707.png)

In this example the following context variables will be accessible after login, in this case only with the _Garden Admin_ Role:

@+InfoProductShowHistory@=N

@+RoleLevel@=50

If you need to define multiple context variables for injection, each one **must be defined on a separate line**. In other words, the list of variables should be separated by new lines.

**PLEASE NOTE** a plus ( + ) prefix is added to these variables to differentiate them from the normal window context variables.

You can use these variables anywhere in the window definition, like the where clause, the read-only logic, display logic, etc.

#### Single SignOn

In iDempiere 11, [support for Single Sign-On](https://docs.idempiere.org/docs/new-features/v11/single-sign-on) (SSO) has been introduced. SSO enables authentication through a third-party identity provider such as Azure MSAL or AWS Cognito server. This eliminates the need to store employee credentials in the database, enhancing security by reducing the exposure of user data to potential threats.

#### Timezone defined by Organization

In iDempiere 10, the feature allowing the definition of [a timezone per tenant](https://idempiere.atlassian.net/browse/IDEMPIERE-5093) was introduced. Nevertheless, there are situations where defining a [timezone per organization](https://docs.idempiere.org/docs/new-features/v11/timezone-by-organization) proves beneficial. iDempiere 11 has now integrated this functionality.

#### More about the new iDempiere 11 improvements

These are just some of the [many improvements](https://docs.idempiere.org/docs/new-features/v11) included in the new version:

-   [Allow disabling OSGi Event Handlers](https://docs.idempiere.org/docs/new-features/v11/disable-osgi-event-handler)
-   [OOMPH Import Projects](https://docs.idempiere.org/docs/new-features/v11/oomph-import-projects)
-   [Added Java Options Field to Setup](https://docs.idempiere.org/docs/new-features/v11/add-java-options-field-to-setup)
-   [Allow to Specify Print Format for Dashboard Content Report](https://docs.idempiere.org/docs/new-features/v11/allow-to-specify-print-format-for-dashboard-content-report)
-   [Enabled the possibility to show Inactive Records through Reference](https://docs.idempiere.org/docs/new-features/v11/enable-showing-inactive-records-through-reference)
-   [Export SQL Insert Scripts](https://docs.idempiere.org/docs/new-features/v11/export-sql-insert-scripts)
-   [Period Close Disallow When Unposted Documents Exist](https://docs.idempiere.org/docs/new-features/v11/period-close-disallow-when-unposted-documents-exists)
-   [Period Control Document Close](https://docs.idempiere.org/docs/new-features/v11/period-control-document-close)
-   [Stocked Expense Type Product](https://docs.idempiere.org/docs/new-features/v11/stocked-expense-type-product)
-   [Tax Rate Tab in Tax Category](https://docs.idempiere.org/docs/new-features/v11/tax-rate-tab-in-tax-category)
-   [Delete Trace Logs Periodically](https://docs.idempiere.org/docs/new-features/v11/delete-trace-logs)
-   [Constraint Type for RecordID and UU](https://docs.idempiere.org/docs/new-features/v11/constraint-type-for-recordid-and-uu)
-   [Implemented Document Base Type Groups](https://docs.idempiere.org/docs/new-features/v11/document-base-type-group)
-   [Generate Model Template](https://docs.idempiere.org/docs/new-features/v11/generate-model-template)
-   [Improved Process Log for more advanced logging options](https://docs.idempiere.org/docs/new-features/v11/improve-process-log-for-more-advanced-logging-options)
-   [Min Max Validation Process Parameters](https://docs.idempiere.org/docs/new-features/v11/min-max-validation-process-parameters)
-   [ESC/Alt+X Shortcut for Closing Tabs (Configurable)](https://docs.idempiere.org/docs/new-features/v11/refactor-escaltx-shortcut-for-closing-tabs)

### iDempiere documentation revamp!

The [documentation team](https://mattermost.idempiere.org/idempiere/channels/documentation) has been diligently working to enhance our documentation. As a result, we are proud to announce the launch of the new [iDempiere documentation website](https://idempiere.github.io/docs/introduction) built with [Docusaurus 2](https://docusaurus.io/).

This modern and collaborative tool not only provides our documentation with a fresh look but also enables developers to contribute to the documentation via [GitHub](https://github.com/idempiere/idempiere.github.io). Each contribution counts towards their total commits on GitHub (we know this matters to many developers). So, we invite you to join this wonderful initiative and contribute to making iDempiere’s documentation even more comprehensive and valuable.

**Important notes:**

-   We’re just getting started, and the documentation is a work in progress. Your contributions are highly valued and encouraged.
-   Initially, our priority is to assist newcomers to the project in getting started more effectively. Therefore, our primary focus will be on enhancing the developer’s documentation, particularly the installation guide for the iDempiere 11 server and development environments.
-   The project will make use of **both the wiki and Docucaurus** together. **It’s important to note that Docusaurus isn’t intended to replace the wiki but will complement it**.

### Play with iDempiere 11 “Synergy”

See iDempiere 11 in action! Open one of our [test servers](/download/try/) and try one of the many new features before you decide to upgrade your system.

---

### The iDempiere 11 “Synergy” Release Squad

This project wouldn’t be possible without the effort of its amazing community. To see a list of the top organizations behind iDempiere, please visit our [organizations’ page](/community/organizations/). The group of people listed below tirelessly supported the release throughout the year:

**Release Lead:** [Carlos Ruiz](/blog/2021/01/12/december-2020-hero-i/).

**Core-Dev team:** [Carlos Ruiz](/blog/2021/01/12/december-2020-hero-i/), [Heng Sin Low](/blog/2021/01/12/idempiere-hero-of-the-month-of-december-2020-part-ii/) and [Deepak Pansheriya](/blog/2020/02/20/hero-of-february-2020/).

**UX/UI Contributors:** [Norbert Bede](/blog/2020/09/23/augusthero2020/), [Nicolas Micoud](/blog/2020/09/23/mayhero2020/), [Diego Ruiz](/blog/2020/03/20/marchhero2020/).

**Marketing & Communication:** [Diego Ruiz](/blog/2020/03/20/marchhero2020/), [Eugene Barg](/blog/2020/04/20/hero-of-april-2020/), [Chuck Boecking](/blog/2022/03/21/idempiere-hero-of-the-month-february-2022/), [Vanessa Castro](/blog/2020/11/28/octoberhero2020/).

**Documentation Leader:** Chuck Boecking and [Frank Wolff](/blog/2023/08/07/idempiere-hero-of-the-month-june-2023/).

**Event Organizers:** [Gaurav Sontakke](/blog/2023/03/08/idempiere-hero-of-the-month-january-february-2023/) and Diego Ruiz.

**Accounting Leader:** [Steven Sackett](/blog/2022/11/22/idempiere-hero-of-the-month-october-2022/).

**Core contributors:** Alan Lescano, [Anozi Mada](/blog/2022/02/28/idempiere-hero-of-the-month-january-2022/), [Deepak Pansheriya](/blog/2020/02/20/hero-of-february-2020/), Diego Ruiz, [Elaine Tan](/blog/2022/09/21/idempiere-hero-of-the-month-august-2022/), Hiep LeQuy, [Igor Pojzl](/blog/2021/07/01/idempiere-hero-of-the-month-may-2021/), [Jasper Sipekes](/blog/2022/10/19/idempiere-hero-of-the-month-september-2022/), Jefferson Dalfre, [Jose Leite](/blog/2024/01/04/idempiere-hero-of-the-month-november-2023/), [Marcos Gabriel de Oliveira Favaretto](/blog/2023/10/19/idempiere-hero-of-the-month-september-2023/), [Matheus Marcelino](/blog/2022/12/30/idempiere-hero-of-the-month-november-2022/), [Murilo Torquato](/blog/2020/10/29/idempiere-hero-of-the-month-september-2020/), Nicolas Micoud, Orlando Curieles, Ricardo Santana, [Peter Takacs](/blog/2022/05/30/idempiere-hero-of-the-month-april-2022/), shivaram493, Vitor Henrique Dos Santos, Vitor Villa, [Zuhri Utama](/blog/2023/10/05/idempiere-hero-of-the-month-august-2023/).

**DevOps:** [Orlando Curieles](/blog/2021/03/19/idempiere-hero-of-the-month-february-2021/), [Dirk Niemeyer](/blog/2022/02/04/idempiere-hero-of-the-month-december-2021/), Murilo Torquato, Marco Longo.

**Release testers:** Andres Lopez, Carlos Ruiz, Diego Ruiz, Deepak Pansheriya, Frank Wolff, Jaures Foutes, Mangalsinh Rajput, Martin Schonbeck, Mohamed Dernoun.

**Development Sponsorship:** [Thomas Bayen](/blog/2021/07/30/idempiere-hero-of-the-month-june-2021/), [Michael Powacht](/blog/2022/08/22/idempiere-hero-of-the-month-july-2022/), Norbert Bede, Leszek Bober, Chuck Boecking, Murilo Torquato.

**Donors:** Eugene Barg, [Hideaki Hagiwara](/blog/2020/09/23/julyhero2020/), Chuck Boecking, Anonymous Racer, Murilo H Torquato, Norbert Bede, [Fernando Saavedra](/blog/2021/08/30/idempiere-hero-of-the-month-july-2021/), Marco Longo, Cap Barthodia team, Bret Stern, Adam Sawtell, Gaurav Sontakke, T.G.I. – Techniques Gestion Informatique, Carlo Morizio.

**Heroes of 2023:** [Gaurav Sontakke](/blog/2023/03/08/idempiere-hero-of-the-month-january-february-2023/), [Sergey Polyarus](/blog/2023/04/27/idempiere-hero-of-the-month-march-2023/), [Anna Fadeeva](/blog/2023/06/01/idempiere-hero-of-the-month-april-2023/), [Henry Manas](/blog/2023/07/17/idempiere-hero-of-the-month-may-2023/), [Frank Wolff](/blog/2023/08/07/idempiere-hero-of-the-month-june-2023/), [Jaures FOUTE](/blog/2023/09/21/idempiere-hero-of-the-month-july-2023/), [Zuhri Utama](/blog/2023/10/05/idempiere-hero-of-the-month-august-2023/), [Marcos Favaretto](/blog/2023/10/19/idempiere-hero-of-the-month-september-2023/), [Ray Lee](/blog/2023/12/01/idempiere-hero-of-the-month-october-2023/), [Jose Leite](/blog/2024/01/04/idempiere-hero-of-the-month-november-2023/), [Mohamed Dernoun](/blog/2024/01/31/idempiere-hero-of-the-month-december-2023/).

**And many others who contributed in different ways:**

```
Jesus Castillo - Yuanaw - Crispian Blackbourn - Vladislav Khrenov - Yogan Naidoo - Keng Longnan - Rohan Ghimire - Galih Pribadi - Sadeep mk - Roni Sinaga - Pedro Rozo - MD Abul Khayer - Peter Shepetko - Alejandro Jesus Guerra - Jose Francisco - Aristo Hadisoeganda - Nik Colonel - budi darmanto - Omondi Austine Bunde - rafiullahnikzad - PAO-JUI LEE - Jeremy Krieg - Jorge Ojeda - Kazumasa Asato - Kazumasa Asato - Markus Bozem - Evgeny Kurensky - Lukas Heidbreder - Dadan - Daniel D - Aishwarya Gore - Anton Fildan - Anwar Parapparambil - Edilson Neto - Evan Sutherland - Giorgio Stefanin - Hassan El-Hadidy - Manoj Kathar - Mohammed Al Asfoor- Nitinpal singh - Prashanth Ranjalkar - Ross Thain - Subhashish Banerjee
```

## Thank you, contributors

iDempiere 11 reflects the countless efforts and passion of its community and would not have been possible without the contributions of many people around the world. Their asynchronous coordination to deliver hundreds of enhancements and fixes into a stable release is a testament to the power and capability of the iDempiere community. This is reflected by the over **500 commits** made to iDempiere’s core last year.

Many thanks to all of the community volunteers who contribute to the [support forums](https://groups.google.com/g/idempiere) by answering questions from iDempiere users around the world.

If contributing to iDempiere appeals to you, please join us and get involved. Discover the different teams that come together to [make iDempiere](/community/get-involved/).

_This list is made manually, if you feel you should have been included [please let us know!](https://mattermost.idempiere.org/idempiere/channels/marketing)_
