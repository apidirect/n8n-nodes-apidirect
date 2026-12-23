// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const capterraCategoriesFields: INodeProperties[] = [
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
				operation: ["categories"],
			},
		},
		options: [
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Text to find in category names",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
		],
	},
];
