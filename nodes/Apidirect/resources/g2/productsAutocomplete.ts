// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const g2ProductsAutocompleteFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Partial product name",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["g2"],
				operation: ["productsAutocomplete"],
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
				operation: ["productsAutocomplete"],
			},
		},
		options: [
			{
				displayName: "Limit",
				name: "limit",
				type: "number",
				typeOptions: {
					minValue: 1,
					maxValue: 100,
				},
				default: 50,
				description: "Max number of results to return",
				routing: {
					send: {
						type: "query",
						property: "limit",
					},
				},
			},
		],
	},
];
