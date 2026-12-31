// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const shopifyStoreCollectionFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Collection URL or collection handle (e.g. `all-products`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["shopify"],
				operation: ["storeCollection"],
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
				resource: ["shopify"],
				operation: ["storeCollection"],
			},
		},
		options: [
			{
				displayName: "Domain",
				name: "domain",
				type: "string",
				default: "",
				description: "Store domain (e.g. `gymshark.com`), needed when `URL` is a handle",
				routing: {
					send: {
						type: "query",
						property: "domain",
					},
				},
			},
		],
	},
];
