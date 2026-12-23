// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const capterraProductAlternativesFields: INodeProperties[] = [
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
				operation: ["productAlternatives"],
			},
		},
	},
];
