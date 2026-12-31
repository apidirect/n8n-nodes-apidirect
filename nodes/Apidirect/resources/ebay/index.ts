// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { ebayCategoriesFields } from './categories';
import { ebayDealsFields } from './deals';
import { ebayItemFields } from './item';
import { ebayItemsFields } from './items';
import { ebaySellerItemsFields } from './sellerItems';
import { ebaySellerFields } from './seller';
import { ebaySellerSoldFields } from './sellerSold';
import { ebayItemSoldFields } from './itemSold';

export const ebayDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["ebay"],
			},
		},
		options: [
			{
				name: "Categories",
				value: "categories",
				action: "Get categories",
				description: "Get eBay's categories with their IDs, for one of 13 eBay sites ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/ebay/categories",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "categories",
								},
							},
						],
					},
				},
			},
			{
				name: "Daily Deals",
				value: "deals",
				action: "Get daily deals",
				description: "Get the items on eBay's Daily Deals page for one of 10 eBay sites ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/ebay/deals",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "items",
								},
							},
						],
					},
				},
			},
			{
				name: "Item Details",
				value: "item",
				action: "Get item details",
				description: "Get an eBay item by URL or item ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/ebay/item",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "item",
								},
							},
						],
					},
				},
			},
			{
				name: "Item Search",
				value: "items",
				action: "Get item search",
				description: "Search active eBay listings by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/ebay/items",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "items",
								},
							},
						],
					},
				},
			},
			{
				name: "Seller Items",
				value: "sellerItems",
				action: "Get seller items",
				description: "Get an eBay seller's active listings by username or profile URL ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/ebay/seller/items",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "items",
								},
							},
						],
					},
				},
			},
			{
				name: "Seller Profile",
				value: "seller",
				action: "Get seller profile",
				description: "Get an eBay seller's profile by username or profile URL ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/ebay/seller",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "seller",
								},
							},
						],
					},
				},
			},
			{
				name: "Seller Sales",
				value: "sellerSold",
				action: "Get seller sales",
				description: "Get an eBay seller's sales, each with the feedback left on it ($0.0075 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/ebay/seller/sold",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "sales",
								},
							},
						],
					},
				},
			},
			{
				name: "Sold Item Details",
				value: "itemSold",
				action: "Get sold item details",
				description: "Get the sale record of an eBay item by URL or item ID ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/ebay/item/sold",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "item",
								},
							},
						],
					},
				},
			},
		],
		default: "categories",
	},
	...ebayCategoriesFields,
	...ebayDealsFields,
	...ebayItemFields,
	...ebayItemsFields,
	...ebaySellerItemsFields,
	...ebaySellerFields,
	...ebaySellerSoldFields,
	...ebayItemSoldFields,
];
