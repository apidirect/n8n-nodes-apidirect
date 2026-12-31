// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const aliexpressProductsFields: INodeProperties[] = [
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
				resource: ["aliexpress"],
				operation: ["products"],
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
				resource: ["aliexpress"],
				operation: ["products"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "Destination country, as a 2-letter code (default: us)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Currency",
				name: "currency",
				type: "string",
				default: "USD",
				description: "Currency of the prices, as a 3-letter code (default: USD)",
				routing: {
					send: {
						type: "query",
						property: "currency",
					},
				},
			},
			{
				displayName: "Free Shipping",
				name: "freeShipping",
				type: "boolean",
				default: false,
				description: "Whether to return only products that offer free shipping",
				routing: {
					send: {
						type: "query",
						property: "free_shipping",
					},
				},
			},
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "en",
				description: "Language of the returned text, as a 2-letter code (default: en)",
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
				description: "Highest price to include, in the requested currency",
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
				description: "Lowest price to include, in the requested currency",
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
				description: "Page number, 1-60 (default: 1). Each page returns up to 60 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Ship From",
				name: "shipFrom",
				type: "string",
				default: "",
				description: "Country the products ship from, as a 2-letter code (e.g. `US`)",
				routing: {
					send: {
						type: "query",
						property: "ship_from",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Best Sellers",
						value: "best_sellers",
					},
					{
						name: "Highest Price",
						value: "highest_price",
					},
					{
						name: "Lowest Price",
						value: "lowest_price",
					},
					{
						name: "Newest",
						value: "newest",
					},
					{
						name: "Relevance",
						value: "relevance",
					},
				],
				default: "relevance",
				description: "Sort order of each page: relevance (default), best_sellers, lowest_price, highest_price, newest",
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
