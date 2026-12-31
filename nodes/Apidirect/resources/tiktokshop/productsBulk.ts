// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tiktokshopProductsBulkFields: INodeProperties[] = [
	{
		displayName: "Product IDs",
		name: "productIds",
		type: "string",
		default: "",
		description: "Up to 15 product IDs or product URLs, comma-separated (e.g. `1732321333307937078,1729412235795534041`)",
		routing: {
			send: {
				type: "query",
				property: "product_ids",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["tiktokshop"],
				operation: ["productsBulk"],
			},
		},
	},
];
