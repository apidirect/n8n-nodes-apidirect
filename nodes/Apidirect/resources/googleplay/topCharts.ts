// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googleplayTopChartsFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["googleplay"],
				operation: ["topCharts"],
			},
		},
		options: [
			{
				displayName: "Category",
				name: "category",
				type: "string",
				default: "APPLICATION",
				description: "Category ID (e.g. GAME, GAME_PUZZLE, COMMUNICATION), as listed by Categories (default: APPLICATION)",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
			{
				displayName: "Chart",
				name: "chart",
				type: "options",
				options: [
					{
						name: "Top Free",
						value: "top_free",
					},
					{
						name: "Top Grossing",
						value: "top_grossing",
					},
					{
						name: "Top Paid",
						value: "top_paid",
					},
				],
				default: "top_free",
				description: "Chart to return: top_free (default), top_paid, top_grossing",
				routing: {
					send: {
						type: "query",
						property: "chart",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "Two-letter store country code (e.g. us, gb, de) (default: us)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "en",
				description: "Language code (e.g. en, de, ja) (default: en)",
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
