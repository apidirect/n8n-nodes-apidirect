// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const etsyShopListingsFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Etsy shop URL or shop name (e.g. `PremiumEngrave`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["etsy"],
				operation: ["shopListings"],
			},
		},
	},
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["etsy"],
				operation: ["shopListings"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 41 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Custom",
						value: "custom",
					},
					{
						name: "Highest Price",
						value: "highest_price",
					},
					{
						name: "Lowest Price",
						value: "lowest_price",
					},
					{
						name: "Newest",
						value: "newest",
					},
				],
				default: "custom",
				description: "Sort order: custom (default), lowest_price, highest_price, newest",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
		],
	},
];
