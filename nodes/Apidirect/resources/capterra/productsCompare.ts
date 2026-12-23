// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const capterraProductsCompareFields: INodeProperties[] = [
	{
		displayName: "Products",
		name: "products",
		type: "string",
		default: "",
		description: "Capterra product IDs, comma-separated (e.g. 135003,168668)",
		routing: {
			send: {
				type: "query",
				property: "products",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["capterra"],
				operation: ["productsCompare"],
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
				operation: ["productsCompare"],
			},
		},
		options: [
			{
				displayName: "Category",
				name: "category",
				type: "string",
				default: "",
				description: "Slug of the category to compare in (e.g. remote-work-software)",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
		],
	},
];
