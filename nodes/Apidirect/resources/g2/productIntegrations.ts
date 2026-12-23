// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const g2ProductIntegrationsFields: INodeProperties[] = [
	{
		displayName: "Product",
		name: "product",
		type: "string",
		default: "",
		description: "Product slug (e.g. `slack`) or G2 product URL",
		routing: {
			send: {
				type: "query",
				property: "product",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["g2"],
				operation: ["productIntegrations"],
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
				resource: ["g2"],
				operation: ["productIntegrations"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 9 results. Each page fetched is billed as one request.",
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
