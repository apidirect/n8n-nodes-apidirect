// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const yelpBusinessReviewsFields: INodeProperties[] = [
	{
		displayName: "Business ID",
		name: "businessId",
		type: "string",
		default: "",
		description: "Yelp business ID (e.g. `mSMZJj2pFvttWLpcDmgrEA`)",
		routing: {
			send: {
				type: "query",
				property: "business_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["yelp"],
				operation: ["businessReviews"],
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
				resource: ["yelp"],
				operation: ["businessReviews"],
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
				displayName: "Include Not Recommended",
				name: "includeNotRecommended",
				type: "boolean",
				default: false,
				description: "Whether to include Yelp's not recommended reviews",
				routing: {
					send: {
						type: "query",
						property: "include_not_recommended",
					},
				},
			},
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "en",
				description: "Language of the reviews, as a two-letter code (e.g. `es`) (default: en)",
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
				description: "Number of pages to fetch, 1-10 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Rating",
				name: "rating",
				type: "string",
				default: "",
				description: "Star ratings to include, comma-separated (e.g. `1,2`): 1, 2, 3, 4, 5",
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
						name: "Elites",
						value: "elites",
					},
					{
						name: "Highest Rated",
						value: "highest_rated",
					},
					{
						name: "Lowest Rated",
						value: "lowest_rated",
					},
					{
						name: "Newest",
						value: "newest",
					},
					{
						name: "Oldest",
						value: "oldest",
					},
					{
						name: "Relevance",
						value: "relevance",
					},
				],
				default: "newest",
				description: "Order of reviews: newest (default), oldest, highest_rated, lowest_rated, relevance, elites",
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
