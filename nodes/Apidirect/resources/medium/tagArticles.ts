// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const mediumTagArticlesFields: INodeProperties[] = [
	{
		displayName: "Tag",
		name: "tag",
		type: "string",
		default: "",
		description: "Tag slug (e.g. python or machine-learning)",
		routing: {
			send: {
				type: "query",
				property: "tag",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["medium"],
				operation: ["tagArticles"],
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
				operation: ["tagArticles"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 25 results. Each page fetched is billed as one request.",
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
