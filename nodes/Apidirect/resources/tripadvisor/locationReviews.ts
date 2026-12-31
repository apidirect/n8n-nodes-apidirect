// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tripadvisorLocationReviewsFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Tripadvisor page URL or location ID (e.g. `13402042`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["tripadvisor"],
				operation: ["locationReviews"],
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
				resource: ["tripadvisor"],
				operation: ["locationReviews"],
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
				displayName: "Language",
				name: "language",
				type: "string",
				default: "en",
				description: "Language to return the reviews in, as a code (e.g. `fr`), or `all` for reviews in every language (default: en)",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Keyword to find in the reviews",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
			{
				displayName: "Rating",
				name: "rating",
				type: "string",
				default: "",
				description: "Ratings to include, comma-separated: 1, 2, 3, 4, 5",
				routing: {
					send: {
						type: "query",
						property: "rating",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Detailed",
						value: "detailed",
					},
					{
						name: "Newest",
						value: "newest",
					},
				],
				default: "newest",
				description: "Sort order: newest (default), detailed",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Trip Type",
				name: "tripType",
				type: "string",
				default: "",
				description: "Trip types to include, comma-separated: family, couples, solo, business, friends",
				routing: {
					send: {
						type: "query",
						property: "trip_type",
					},
				},
			},
		],
	},
];
