// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tiktokAdsFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["tiktok"],
				operation: ["ads"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-16 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Period",
				name: "period",
				type: "options",
				options: [
					{
						name: "180",
						value: "180",
					},
					{
						name: "30",
						value: "30",
					},
					{
						name: "7",
						value: "7",
					},
				],
				default: "180",
				description: "Time period in days: 7, 30, 180 (default)",
				routing: {
					send: {
						type: "query",
						property: "period",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Search keyword",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
		],
	},
];
