// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const aliexpressProductFields: INodeProperties[] = [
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
				operation: ["product"],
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
				operation: ["product"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "Destination country, as a 2-letter code (default: us)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Currency",
				name: "currency",
				type: "string",
				default: "USD",
				description: "Currency of the prices, as a 3-letter code (default: USD)",
				routing: {
					send: {
						type: "query",
						property: "currency",
					},
				},
			},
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
			{
				displayName: "State",
				name: "state",
				type: "string",
				default: "",
				description: "Destination state or province (e.g. `Texas`)",
				routing: {
					send: {
						type: "query",
						property: "state",
					},
				},
			},
		],
	},
];
