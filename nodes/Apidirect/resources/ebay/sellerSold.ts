// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const ebaySellerSoldFields: INodeProperties[] = [
	{
		displayName: "Username",
		name: "username",
		type: "string",
		default: "",
		description: "EBay seller username or profile URL (e.g. `musicmagpie`)",
		routing: {
			send: {
				type: "query",
				property: "username",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["ebay"],
				operation: ["sellerSold"],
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
				resource: ["ebay"],
				operation: ["sellerSold"],
			},
		},
		options: [
			{
				displayName: "Get Sentiment",
				name: "getSentiment",
				type: "boolean",
				default: false,
				description: "Whether to add AI emotion analysis (dominant emotion, polarity, intensity) to each result. Adds $0.001 per page.",
				routing: {
					send: {
						type: "query",
						property: "get_sentiment",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 200 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Period",
				name: "period",
				type: "options",
				options: [
					{
						name: "12m",
						value: "12m",
					},
					{
						name: "1m",
						value: "1m",
					},
					{
						name: "6m",
						value: "6m",
					},
					{
						name: "All",
						value: "all",
					},
				],
				default: "all",
				description: "How long ago the feedback was left, in months: all (default), 1m, 6m, 12m",
				routing: {
					send: {
						type: "query",
						property: "period",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Words to find in the item title",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Newest",
						value: "newest",
					},
					{
						name: "Relevance",
						value: "relevance",
					},
				],
				default: "newest",
				description: "Sort order: newest (default), relevance",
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
