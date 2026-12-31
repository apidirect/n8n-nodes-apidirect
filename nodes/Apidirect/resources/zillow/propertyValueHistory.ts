// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const zillowPropertyValueHistoryFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Zillow property URL or property ID (e.g. `29403239`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["zillow"],
				operation: ["propertyValueHistory"],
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
				resource: ["zillow"],
				operation: ["propertyValueHistory"],
			},
		},
		options: [
			{
				displayName: "Period",
				name: "period",
				type: "options",
				options: [
					{
						name: "10y",
						value: "10y",
					},
					{
						name: "1y",
						value: "1y",
					},
					{
						name: "5y",
						value: "5y",
					},
				],
				default: "10y",
				description: "How far back the history goes: 1y, 5y, 10y (default)",
				routing: {
					send: {
						type: "query",
						property: "period",
					},
				},
			},
		],
	},
];
