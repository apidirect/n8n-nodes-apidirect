// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const producthuntProductsFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Search keywords",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["producthunt"],
				operation: ["products"],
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
				resource: ["producthunt"],
				operation: ["products"],
			},
		},
		options: [
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number (default: 1)",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
		],
	},
];
