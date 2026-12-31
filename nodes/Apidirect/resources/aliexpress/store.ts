// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const aliexpressStoreFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "AliExpress store URL or store ID (e.g. `1103665128`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["aliexpress"],
				operation: ["store"],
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
				resource: ["aliexpress"],
				operation: ["store"],
			},
		},
		options: [
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Keyword for a product the store sells, such as its title. Adds the store's country, opening date and feedback figures.",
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
