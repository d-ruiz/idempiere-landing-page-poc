---
title: "Hidden Gems – iDempiere PO Attributes"
slug: "2023/05/09/hidden-gems-idempiere-po-attributes"
date: 2023-05-09
updated: 2023-05-09
author: "Diego Ruiz"
categories: ["iDempiere bloggers"]
tags: ["community contributions","community-driven open source","communitypoweredenterprise","developer tools","developers tools","developing iDempiere","free open source erp","idempiere","open source community","oss community"]
excerpt: "This happened to our team last week. If you’re an iDempiere developer, maybe it has happened to you as well."
cover: "./cover.jpg"
coverAlt: ""
wpId: 2815
---

This happened to our team last week. If you’re an iDempiere developer, maybe it has happened to you as well.

Firstly, we needed to develop a custom [_Event Handler_](https://docs.idempiere.org/docs/basic-development/plugin-development/plugin-eventhandler) to manage a special case of deleting draft shipments when the originating sales order was reactivated. So far, so good, quite easy to do.

Two weeks later, there was a business case where the price on completed sales orders needed to be updated to reflect the real amount invoiced in the associated invoice after completion. This was simply another after-complete _Event Handler_ on invoices, where we needed to programmatically reactivate the order, update the price in the corresponding order lines, and complete it again. Everything was working quite well.

## Problem

However, as you might have discovered already, both event handlers were getting called when completing the invoice, which produced unwanted behavior. Every time an invoice was completed, all the draft shipments of the original order were deleted.

This was completely wrong. The first event handler should be called only when the user manually reactivated the sales order. But how could our code know that the Event Handler was being triggered by the user and not by the other event handler?

## Solution

A custom Yes-No column in the table, which value was set when running the first code? That would work, but do we need to change the database just for that?

Luckily, we remembered a hidden gem developed by [Heng Sin](/blog/2021/01/12/idempiere-hero-of-the-month-of-december-2020-part-ii/) some time ago: **PO attributes!** That was what we needed. Instead of creating a new column in the database, all we needed was to set an attribute to the MOrder object. Something like:

```java
	private static void reactivateOrder(MOrder order) {
		try {
			order.set_Attribute(OrderHelper.ISMANUAL_REACTIVATE_ATTRIBUTE_NAME, false);
			order.reActivateIt();
			order.saveEx();
		} catch (Exception e) {
			throw new AdempiereException(e);
		} finally {
			order.set_Attribute(OrderHelper.ISMANUAL_REACTIVATE_ATTRIBUTE_NAME, null);
		}
	}
```

and that’s it. We could read that attribute from the other part of the code like this:

```java
	public static boolean isManualReactivate(MOrder order) {
		if (order.get_Attribute(ISMANUAL_REACTIVATE_ATTRIBUTE_NAME) != null)
			return (boolean) order.get_Attribute(ISMANUAL_REACTIVATE_ATTRIBUTE_NAME);

		return true;
	}
```

And the system could know when it needed to delete the shipments or not. This is an amazing instrument for developers that is not well known.

Would you solve this issue in a different way? Please let me know how in the comments.

_Note: These attributes are stored in the cache, so it’s better to set them to null in a finally block to avoid inconsistencies._
