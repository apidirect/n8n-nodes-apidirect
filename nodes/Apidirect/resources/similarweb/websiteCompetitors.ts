// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const similarwebWebsiteCompetitorsFields: INodeProperties[] = [
	{
		displayName: "Domain",
		name: "domain",
		type: "string",
		default: "",
		description: "Website domain or URL (e.g. `shopify.com`)",
		routing: {
			send: {
				type: "query",
				property: "domain",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["similarweb"],
				operation: ["websiteCompetitors"],
			},
		},
	},
];
