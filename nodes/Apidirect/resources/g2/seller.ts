// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const g2SellerFields: INodeProperties[] = [
	{
		displayName: "Seller",
		name: "seller",
		type: "string",
		default: "",
		description: "Seller slug (e.g. `atlassian`) or G2 seller URL",
		routing: {
			send: {
				type: "query",
				property: "seller",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["g2"],
				operation: ["seller"],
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
				resource: ["g2"],
				operation: ["seller"],
			},
		},
		options: [
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number (default: 1). Each page returns up to 9 results.",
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
