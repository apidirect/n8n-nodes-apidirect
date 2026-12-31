// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const bingVideosFields: INodeProperties[] = [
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
				resource: ["bing"],
				operation: ["videos"],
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
				displayName: "Duration",
				name: "duration",
				type: "options",
				options: [
					{
						name: "Any",
						value: "any",
					},
					{
						name: "Long",
						value: "long",
					},
					{
						name: "Medium",
						value: "medium",
					},
					{
						name: "Short",
						value: "short",
					},
				],
				default: "any",
				description: "Length of the video: any (default), short, medium, long",
				routing: {
					send: {
						type: "query",
						property: "duration",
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
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-4 (default: 1). Each page returns up to 35 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Safe Search",
				name: "safeSearch",
				type: "options",
				options: [
					{
						name: "Moderate",
						value: "moderate",
					},
					{
						name: "Off",
						value: "off",
					},
					{
						name: "Strict",
						value: "strict",
					},
				],
				default: "off",
				description: "SafeSearch level: off (default), moderate, strict",
				routing: {
					send: {
						type: "query",
						property: "safe_search",
					},
				},
			},
			{
				displayName: "Time",
				name: "time",
				type: "options",
				options: [
					{
						name: "Any",
						value: "any",
					},
					{
						name: "Day",
						value: "day",
					},
					{
						name: "Month",
						value: "month",
					},
					{
						name: "Week",
						value: "week",
					},
					{
						name: "Year",
						value: "year",
					},
				],
				default: "any",
				description: "How far back to search: any (default), day, week, month, year",
				routing: {
					send: {
						type: "query",
						property: "time",
					},
				},
			},
		],
	},
];
