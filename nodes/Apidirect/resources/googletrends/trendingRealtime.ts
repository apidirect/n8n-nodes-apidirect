// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googletrendsTrendingRealtimeFields: INodeProperties[] = [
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
				operation: ["trendingRealtime"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "2-letter country code (default: us)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Hours",
				name: "hours",
				type: "options",
				options: [
					{
						name: "168",
						value: "168",
					},
					{
						name: "24",
						value: "24",
					},
					{
						name: "4",
						value: "4",
					},
					{
						name: "48",
						value: "48",
					},
				],
				default: "24",
				description: "Length of the time window, in hours: 4, 24 (default), 48, 168",
				routing: {
					send: {
						type: "query",
						property: "hours",
					},
				},
			},
		],
	},
];
