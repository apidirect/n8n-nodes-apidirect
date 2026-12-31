// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { googletrendsAutocompleteFields } from './autocomplete';
import { googletrendsCategoriesFields } from './categories';
import { googletrendsRegionsFields } from './regions';
import { googletrendsInterestFields } from './interest';
import { googletrendsTrendingRealtimeFields } from './trendingRealtime';
import { googletrendsRelatedQueriesFields } from './relatedQueries';
import { googletrendsTrendingFields } from './trending';

export const googletrendsDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["googletrends"],
			},
		},
		options: [
			{
				name: "Autocomplete",
				value: "autocomplete",
				action: "Get autocomplete",
				description: "Find Google Trends topics that match a search term ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googletrends/autocomplete",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "suggestions",
								},
							},
						],
					},
				},
			},
			{
				name: "Categories",
				value: "categories",
				action: "Get categories",
				description: "List the Google Trends categories, or filter them by name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googletrends/categories",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "categories",
								},
							},
						],
					},
				},
			},
			{
				name: "Interest by Region",
				value: "regions",
				action: "Get interest by region",
				description: "Get Google Trends search interest by country, region or metro area for a search term or topic, or compare up to 5 ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googletrends/regions",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "regions",
								},
							},
						],
					},
				},
			},
			{
				name: "Interest Over Time",
				value: "interest",
				action: "Get interest over time",
				description: "Get Google Trends search interest over time for a search term or topic, or compare up to 5 ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googletrends/interest",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "timeline",
								},
							},
						],
					},
				},
			},
			{
				name: "Realtime Trending",
				value: "trendingRealtime",
				action: "Get realtime trending",
				description: "Get the searches that trended in a country over the last 4, 24, 48 or 168 hours on Google Trends ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googletrends/trending/realtime",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "trends",
								},
							},
						],
					},
				},
			},
			{
				name: "Related Queries",
				value: "relatedQueries",
				action: "Get related queries",
				description: "Get the Google Trends queries related to a search term or topic ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googletrends/related-queries",
					},
				},
			},
			{
				name: "Trending Now",
				value: "trending",
				action: "Get trending now",
				description: "Get the newest trending searches in a country from Google Trends ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googletrends/trending",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "trends",
								},
							},
						],
					},
				},
			},
		],
		default: "autocomplete",
	},
	...googletrendsAutocompleteFields,
	...googletrendsCategoriesFields,
	...googletrendsRegionsFields,
	...googletrendsInterestFields,
	...googletrendsTrendingRealtimeFields,
	...googletrendsRelatedQueriesFields,
	...googletrendsTrendingFields,
];
