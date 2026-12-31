// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googletrendsRegionsFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "1 to 5 search terms or topic IDs (e.g. `/m/02vqfm`), separated by commas and compared with each other",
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
				operation: ["regions"],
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
				operation: ["regions"],
			},
		},
		options: [
			{
				displayName: "Category",
				name: "category",
				type: "number",
				default: 0,
				description: "Category ID from Categories (`0` is all categories) (default: 0)",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "",
				description: "Country code (e.g. `US`) or region code (e.g. `US-CA`, `GB-ENG`); worldwide when empty.",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Property",
				name: "property",
				type: "options",
				options: [
					{
						name: "Images",
						value: "images",
					},
					{
						name: "News",
						value: "news",
					},
					{
						name: "Shopping",
						value: "shopping",
					},
					{
						name: "Web",
						value: "web",
					},
					{
						name: "Youtube",
						value: "youtube",
					},
				],
				default: "web",
				description: "Google service to measure searches on: web (default), images, news, youtube, shopping",
				routing: {
					send: {
						type: "query",
						property: "property",
					},
				},
			},
			{
				displayName: "Resolution",
				name: "resolution",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Metro",
						value: "metro",
					},
					{
						name: "Region",
						value: "region",
					},
				],
				default: "",
				description: "Size of the areas returned, used with `country` (`metro` is for the United States): region, metro",
				routing: {
					send: {
						type: "query",
						property: "resolution",
					},
				},
			},
			{
				displayName: "Timeframe",
				name: "timeframe",
				type: "string",
				default: "today 12-m",
				description: "Time range as `now 1-H`, `now 4-H`, `now 1-d`, `now 7-d`, `today 1-m`, `today 3-m`, `today 12-m`, `today 5-y`, `all`, or two dates as `YYYY-MM-DD YYYY-MM-DD` (default: today 12-m)",
				routing: {
					send: {
						type: "query",
						property: "timeframe",
					},
				},
			},
		],
	},
];
