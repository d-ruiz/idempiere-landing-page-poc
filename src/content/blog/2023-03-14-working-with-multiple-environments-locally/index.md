---
title: "Working with multiple environments locally"
slug: "2023/03/14/working-with-multiple-environments-locally"
date: 2023-03-14
updated: 2023-03-16
author: "Diego Ruiz"
categories: ["iDempiere bloggers","iDempiere Gotcha"]
tags: ["community contributions","community-driven open source","communitypoweredenterprise","free open source erp","idempiere","iDempiereGotcha","oss community"]
excerpt: "If you’re an iDempiere developer with many implementations simultaneously, this scenario might sound familiar to you."
cover: "./cover.png"
coverAlt: ""
wpId: 2697
---

If you’re an iDempiere developer with many implementations simultaneously, this scenario might sound familiar to you.

You are working at the same time on two different projects which use different plug-ins and different databases. You change often from one to the other, and you also like to have a clean version of iDempiere vanilla with a pristine database. Let’s be honest, it makes everything easier to keep that one. When someone reports a bug, you can easily check if the bug is in iDempiere vanilla or caused by some of your plug-ins or perhaps data corruption.

To make your life easier, you keep the same source code and version on all your implementations, so you only need one workspace in Eclipse. However, by default every time you want to change from one project to the other, you would need to modify the launcher by adding and removing custom plug-ins and running _install.app_ to change the database. if you have to do this often, it is simply a waste of time and can be easily improved.

This is how I do it (BTW – I’ve documented this on the [iDempiere wiki](https://wiki.idempiere.org/en/Working_with_multiple_environments_locally), if you think I missed any step or important thing, please feel free to add it):

## Create a copy of the idempiere.properties files and give it a meaningful name.

I usually create an idempiere folder in my home directory and copy all the custom properties files there:

`cp idempiere.properties /home/diego/.idempiere/freibier.properties`

Open the new properties files and change the database configuration accordingly (name, host, port).

![](./photo_2023-03-14_18-32-15.jpg)

## Create a new launcher on Eclipse.

Open the Run Configurations window, right click on the server.product launcher and click on ‘duplicate’.

Give it a meaningful name. I usually use the same name from the properties file. F.i. server.product freibier.

Open the plug-ins tab and add all the plug-ins you need for each project. Finally, navigate to the Arguments Tab and add at the end of the VM arguments the following property

```
 -DPropertyFile=/home/diego/.idempiere/freibier.properties
```

![](./image-1024x638.png)

---

**Repeat steps 1 and 2 for every project you want.**

That’s it, now you can run each launcher independently every time without having to change anything else.

_Do you have a different way of doing this? Please leave a comment below explaining how you do it and let us all learn from you_
