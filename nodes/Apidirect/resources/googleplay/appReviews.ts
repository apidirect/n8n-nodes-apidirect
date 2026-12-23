// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googleplayAppReviewsFields: INodeProperties[] = [
	{
		displayName: "App ID",
		name: "appId",
		type: "string",
		default: "",
		description: "App ID, the package name (e.g. com.whatsapp)",
		routing: {
			send: {
				type: "query",
				property: "app_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["googleplay"],
				operation: ["appReviews"],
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
				resource: ["googleplay"],
				operation: ["appReviews"],
			},
		},
		options: [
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
				displayName: "Device",
				name: "device",
				type: "options",
				options: [
					{
						name: "Car",
						value: "car",
					},
					{
						name: "Chromebook",
						value: "chromebook",
					},
					{
						name: "Default",
						value: "",
					},
					{
						name: "Phone",
						value: "phone",
					},
					{
						name: "Tablet",
						value: "tablet",
					},
					{
						name: "Tv",
						value: "tv",
					},
					{
						name: "Watch",
						value: "watch",
					},
				],
				default: "",
				description: "Type of device the reviews were written on: phone, tablet, watch, chromebook, tv, car",
				routing: {
					send: {
						type: "query",
						property: "device",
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
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 100 results. Each page fetched is billed as one request.",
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
				type: "number",
				default: 0,
				description: "Star rating to filter by, 1 to 5, 1-5",
				routing: {
					send: {
						type: "query",
						property: "rating",
					},
				},
			},
			{
				displayName: "Review Type",
				name: "reviewType",
				type: "options",
				options: [
					{
						name: "Critical",
						value: "critical",
					},
					{
						name: "Default",
						value: "",
					},
					{
						name: "Positive",
						value: "positive",
					},
				],
				default: "",
				description: "Positive (4 and 5 star) or critical (1 to 3 star) reviews only: positive, critical",
				routing: {
					send: {
						type: "query",
						property: "review_type",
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
						name: "Most Relevant",
						value: "most_relevant",
					},
					{
						name: "Newest",
						value: "newest",
					},
				],
				default: "newest",
				description: "Order of the reviews: newest (default), most_relevant, highest_rated",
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
