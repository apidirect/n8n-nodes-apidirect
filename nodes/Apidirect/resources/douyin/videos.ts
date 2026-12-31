// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const douyinVideosFields: INodeProperties[] = [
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
				resource: ["douyin"],
				operation: ["videos"],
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
				resource: ["douyin"],
				operation: ["videos"],
			},
		},
		options: [
			{
				displayName: "Duration",
				name: "duration",
				type: "options",
				options: [
					{
						name: "1 5m",
						value: "1_5m",
					},
					{
						name: "All",
						value: "all",
					},
					{
						name: "Over 5m",
						value: "over_5m",
					},
					{
						name: "Under 1m",
						value: "under_1m",
					},
				],
				default: "all",
				description: "Video length to include: all (default), under_1m, 1_5m, over_5m",
				routing: {
					send: {
						type: "query",
						property: "duration",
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
				description: "Number of pages to fetch, 1-26 (default: 1). Each page returns up to 8 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Publish Time",
				name: "publishTime",
				type: "options",
				options: [
					{
						name: "0",
						value: "0",
					},
					{
						name: "1",
						value: "1",
					},
					{
						name: "180",
						value: "180",
					},
					{
						name: "7",
						value: "7",
					},
				],
				default: "0",
				description: "How many days back to search, with `0` for any time: 0 (default), 1, 7, 180",
				routing: {
					send: {
						type: "query",
						property: "publish_time",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Most Liked",
						value: "most_liked",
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
				description: "Sort order: relevance (default), most_liked, newest",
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
