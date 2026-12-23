// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const g2ProductFeaturesFields: INodeProperties[] = [
	{
		displayName: "Product",
		name: "product",
		type: "string",
		default: "",
		description: "Product slug (e.g. `slack`) or G2 product URL",
		routing: {
			send: {
				type: "query",
				property: "product",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["g2"],
				operation: ["productFeatures"],
			},
		},
	},
];
