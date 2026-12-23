// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const mediumListFields: INodeProperties[] = [
	{
		displayName: "List ID",
		name: "listId",
		type: "string",
		default: "",
		description: "List ID, the code at the end of a list URL (e.g. c7bc6e1ee00f)",
		routing: {
			send: {
				type: "query",
				property: "list_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["medium"],
				operation: ["list"],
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
				resource: ["medium"],
				operation: ["list"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 50 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
		],
	},
];
