---
title: "Status Line as Dashboard Widget"
slug: "2024/07/10/status-line-as-dashboard-widget"
date: 2024-07-10
updated: 2024-07-10
author: "Diego Ruiz"
categories: ["iDempiere Gotcha"]
tags: ["BI","community-driven open source","communitypoweredenterprise","dashboard","idempiere","kpis","metrics"]
excerpt: "As a business in operation, we can easily be buried under tons of information coming from all directions. What we need are business insights. This feature allows us to highlight the most valuable…"
cover: "./cover.jpg"
coverAlt: ""
wpId: 3210
---

As a business in operation, we can easily be buried under tons of information coming from all directions. What we need are business insights. This feature allows us to highlight the most valuable and/or actionable pieces of information directly in the user’s interface, making it readily accessible for every user.

---

Table of contents

1.  [Benefits](#benefits)
2.  [Step-by-step guide on how to configure](#step-by-step-guide-on-how-to-configure)
3.  [Practical Applications](#practical-applications)
4.  [Conclusion](#conclusion)

---

## Benefits

This feature allows users to define and display dashboard content using status lines in iDempiere. This can be done by creating a custom HTML through system messages and SQL statements, additionally, with dashboards the users can:

-   Create dynamic and informative dashboards without the need for coding.
-   Enable real-time monitoring of key metrics, such as today’s revenue.
-   Provide a visual and interactive representation of important data, allowing users to quickly gain insights and make informed decisions, thereby enhancing overall productivity and efficiency.

## Step-by-step guide on how to configure

1.  **Configure a [status line record](https://docs.idempiere.org/docs/new-features/v2.1/configurable-status-line):**
    -   Log in as a System administrator.
    -   Open the _Status Line_ window.
    -   Create a new Message. It can contain HTML for a nicer formatting.
    -   Add the corresponding SQL Statement.
2.  **Configure the dashboard widget:**
    -   Log in as the tenant you want to show the indicator on.
    -   Open the Dashboard Content window.
    -   Create a new record.
    -   Give a meaningful name.
    -   Set the status line created above in the Status Line field.
    -   Set the column where the widget should be displayed.
    -   Set the Line No.
    -   Log out and log back in

![](./photo_2024-07-10_15-09-49-1024x442.jpg)

You can find an example of the configuration in the [test server](https://test.idempiere.org/webui/index.zul?Action=Zoom&AD_Table_ID=200107&Record_ID=200023).

## Practical Applications

These are just some examples of metrics that can be measured using status lines in dashboards. You can see some examples on the demo servers.

-   YTD-Sales
-   Total Sales
-   Number of Orders (total or per period)
-   Number of Customers (total or per period)
-   New Customers in the Last Month
-   Customer Retention Rate
-   Manufacturing Orders. %% of Produced vs Orders (planned vs. actual)

## Conclusion

Incorporating the _Status Line as a Dashboard Widget_ feature in your iDempiere offers significant benefits for businesses by providing a powerful tool for real-time monitoring and visualization of key metrics. This feature allows users to create dynamic dashboards without coding, **ensuring that the most valuable and actionable information is easily accessible**. By transforming raw data into insightful visual representations, this feature enhances decision-making, productivity, and efficiency. Leverage this hidden gem in iDempiere to stay ahead in your operations and make informed business decisions.

For more details, visit the technical documentation [here](https://docs.idempiere.org/docs/new-features/v10/status-line-as-dashboard-widget).

Do you have further questions? Join our [community forums](https://groups.google.com/g/idempiere) to share your experiences and learn from other users.
