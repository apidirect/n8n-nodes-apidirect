// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const indeedCompanyReviewsFields: INodeProperties[] = [
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Company name or Indeed company slug (e.g. Microsoft)",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["indeed"],
				operation: ["companyReviews"],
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
				resource: ["indeed"],
				operation: ["companyReviews"],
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
				description: "Number of pages to fetch, 1-10 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Highest Rated",
						value: "highest_rated",
					},
					{
						name: "Lowest Rated",
						value: "lowest_rated",
					},
					{
						name: "Most Helpful",
						value: "most_helpful",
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
				description: "Sort order: relevance (default), most_helpful, highest_rated, lowest_rated, newest",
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
