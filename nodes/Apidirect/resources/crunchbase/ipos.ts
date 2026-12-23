// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseIposFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["ipos"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 15 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Stock Exchange",
				name: "stockExchange",
				type: "string",
				default: "",
				description: "Stock exchange code in lower case (e.g. nasdaq, nse, hkg)",
				routing: {
					send: {
						type: "query",
						property: "stock_exchange",
					},
				},
			},
			{
				displayName: "Went Public After",
				name: "wentPublicAfter",
				type: "string",
				default: "",
				description: "Went public on or after this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "went_public_after",
					},
				},
			},
			{
				displayName: "Went Public Before",
				name: "wentPublicBefore",
				type: "string",
				default: "",
				description: "Went public on or before this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "went_public_before",
					},
				},
			},
		],
	},
];
