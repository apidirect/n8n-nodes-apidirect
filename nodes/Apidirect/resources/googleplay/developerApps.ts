// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googleplayDeveloperAppsFields: INodeProperties[] = [
	{
		displayName: "Developer",
		name: "developer",
		type: "string",
		default: "",
		description: "Developer's numeric ID (e.g. 5700313618786177705) or name as shown in the store (e.g. WhatsApp LLC).",
		routing: {
			send: {
				type: "query",
				property: "developer",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["googleplay"],
				operation: ["developerApps"],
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
				resource: ["googleplay"],
				operation: ["developerApps"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "Two-letter store country code (e.g. us, gb, de) (default: us)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "en",
				description: "Language code (e.g. en, de, ja) (default: en)",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 50 results. Each page fetched is billed as one request.",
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
