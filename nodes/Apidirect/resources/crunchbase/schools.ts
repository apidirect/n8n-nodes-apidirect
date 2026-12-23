// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseSchoolsFields: INodeProperties[] = [
	{
		displayName: "Name",
		name: "name",
		type: "string",
		default: "",
		description: "Text to match in the name. Provide exactly one of: Name.",
		routing: {
			send: {
				type: "query",
				property: "name",
			},
		},
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["schools"],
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
				resource: ["crunchbase"],
				operation: ["schools"],
			},
		},
		options: [
			{
				displayName: "Location",
				name: "location",
				type: "string",
				default: "",
				description: "Place name (e.g. San Francisco, Germany or Berlin, Germany), location permalink or UUID",
				routing: {
					send: {
						type: "query",
						property: "location",
					},
				},
			},
			{
				displayName: "Name Match",
				name: "nameMatch",
				type: "options",
				options: [
					{
						name: "Contains",
						value: "contains",
					},
					{
						name: "Starts",
						value: "starts",
					},
				],
				default: "contains",
				description: "Whether name matches a whole word anywhere in the name, or the start of the name: contains (default), starts",
				routing: {
					send: {
						type: "query",
						property: "name_match",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 15 results. Each page fetched is billed as one request.",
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
