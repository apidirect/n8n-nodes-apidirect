// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const similarwebAutocompleteFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Start of a domain, brand or app name",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["similarweb"],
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
				resource: ["similarweb"],
				operation: ["autocomplete"],
			},
		},
		options: [
			{
				displayName: "Type",
				name: "type",
				type: "options",
				options: [
					{
						name: "All",
						value: "all",
					},
					{
						name: "Apps",
						value: "apps",
					},
					{
						name: "Websites",
						value: "websites",
					},
				],
				default: "all",
				description: "What to suggest: all (default), websites, apps",
				routing: {
					send: {
						type: "query",
						property: "type",
					},
				},
			},
		],
	},
];
