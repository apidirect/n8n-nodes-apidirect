// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const bingShoppingFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Search keyword",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["bing"],
				operation: ["shopping"],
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
				resource: ["bing"],
				operation: ["shopping"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "Country to search in, as a 2-letter code (default: us)",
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
				description: "Language of the results, as a 2-letter code (default: en)",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
			{
				displayName: "Max Price",
				name: "maxPrice",
				type: "number",
				default: 0,
				description: "Highest price to include",
				routing: {
					send: {
						type: "query",
						property: "max_price",
					},
				},
			},
			{
				displayName: "Min Price",
				name: "minPrice",
				type: "number",
				default: 0,
				description: "Lowest price to include",
				routing: {
					send: {
						type: "query",
						property: "min_price",
					},
				},
			},
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number, 1-5 (default: 1). Each page returns up to 36 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Highest Price",
						value: "highest_price",
					},
					{
						name: "Lowest Price",
						value: "lowest_price",
					},
					{
						name: "Relevance",
						value: "relevance",
					},
				],
				default: "relevance",
				description: "Sort order: relevance (default), lowest_price, highest_price",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
		],
	},
];
