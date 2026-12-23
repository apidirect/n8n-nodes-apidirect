// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const capterraProductFields: INodeProperties[] = [
	{
		displayName: "Product",
		name: "product",
		type: "string",
		default: "",
		description: "Capterra product ID (e.g. 135003), product page URL or product name",
		routing: {
			send: {
				type: "query",
				property: "product",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["capterra"],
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
				resource: ["capterra"],
				operation: ["product"],
			},
		},
		options: [
			{
				displayName: "Site",
				name: "site",
				type: "string",
				default: "com",
				description: "Capterra site, by domain ending (e.g. com, co.uk, com.au) (default: com)",
				routing: {
					send: {
						type: "query",
						property: "site",
					},
				},
			},
		],
	},
];
