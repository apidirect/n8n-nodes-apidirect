// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googletrendsAutocompleteFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Search term to find topics for",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["googletrends"],
				operation: ["autocomplete"],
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
				resource: ["googletrends"],
				operation: ["autocomplete"],
			},
		},
		options: [
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "en",
				description: "Language code for the topic names and types, such as `en`, `de` or `ja` (default: en)",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
		],
	},
];
