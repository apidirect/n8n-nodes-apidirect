// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const aliexpressProductReviewsFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "AliExpress product URL or product ID (e.g. `3256806780004905`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["aliexpress"],
				operation: ["productReviews"],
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
				operation: ["productReviews"],
			},
		},
		options: [
			{
				displayName: "Filter",
				name: "filter",
				type: "options",
				options: [
					{
						name: "All",
						value: "all",
					},
					{
						name: "With Follow Up",
						value: "with_follow_up",
					},
					{
						name: "With Photos",
						value: "with_photos",
					},
				],
				default: "all",
				description: "Which reviews to return (`with_follow_up`: reviews the buyer later added to): all (default), with_photos, with_follow_up",
				routing: {
					send: {
						type: "query",
						property: "filter",
					},
				},
			},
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
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
		],
	},
];
