// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const workdayCountriesFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["workday"],
				operation: ["countries"],
			},
		},
		options: [
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Part of a country name, or an ISO code (e.g. `united`, `US`)",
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
