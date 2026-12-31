// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tiktokshopFlashSalesFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["tiktokshop"],
				operation: ["flashSales"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "Jp",
						value: "jp",
					},
					{
						name: "Us",
						value: "us",
					},
				],
				default: "us",
				description: "TikTok Shop market, as a two-letter country code: us (default), jp",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-5 (default: 1). Each page returns up to 40 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
		],
	},
];
