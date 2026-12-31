// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const similarwebTechnologyFields: INodeProperties[] = [
	{
		displayName: "Technology",
		name: "technology",
		type: "string",
		default: "",
		description: "Technology name or slug (e.g. `Shopify`, `google-analytics`)",
		routing: {
			send: {
				type: "query",
				property: "technology",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["similarweb"],
				operation: ["technology"],
			},
		},
	},
];
