// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const websiteUrlsFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Website URL (e.g. `https://docs.python.org`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["website"],
				operation: ["urls"],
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
				resource: ["website"],
				operation: ["urls"],
			},
		},
		options: [
			{
				displayName: "Include Subdomains",
				name: "includeSubdomains",
				type: "boolean",
				default: false,
				description: "Whether to include the subdomain URLs listed in the sitemaps",
				routing: {
					send: {
						type: "query",
						property: "include_subdomains",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Text to look for in the URLs, with matching URLs returned at the top of the list (e.g. `/docs`)",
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
