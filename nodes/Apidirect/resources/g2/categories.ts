// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const g2CategoriesFields: INodeProperties[] = [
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
				operation: ["categories"],
			},
		},
		options: [
			{
				displayName: "Group",
				name: "group",
				type: "string",
				default: "",
				description: "Top-level group name, as listed in `groups`",
				routing: {
					send: {
						type: "query",
						property: "group",
					},
				},
			},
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
