// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const aliexpressProductDescriptionFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "AliExpress product URL or product ID (e.g. `3256806780004905`)",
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
				operation: ["productDescription"],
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
				operation: ["productDescription"],
			},
		},
		options: [
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "en",
				description: "Language of the returned text, as a 2-letter code (default: en)",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
		],
	},
];
