// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const shopifyStoreProductRecommendationsFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Product URL or product handle (e.g. `mens-tree-runners-wheat-dark-beige`)",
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
				operation: ["storeProductRecommendations"],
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
				operation: ["storeProductRecommendations"],
			},
		},
		options: [
			{
				displayName: "Domain",
				name: "domain",
				type: "string",
				default: "",
				description: "Store domain (e.g. `allbirds.com`), needed when `URL` is a handle",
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
