// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { googleplayAppDataSafetyFields } from './appDataSafety';
import { googleplayAppFields } from './app';
import { googleplayAppPermissionsFields } from './appPermissions';
import { googleplayAppReviewsFields } from './appReviews';
import { googleplayAppsFields } from './apps';
import { googleplayAppsBulkFields } from './appsBulk';
import { googleplayCategoriesFields } from './categories';
import { googleplayDeveloperAppsFields } from './developerApps';
import { googleplayAutocompleteFields } from './autocomplete';
import { googleplayAppSimilarFields } from './appSimilar';
import { googleplaySitemapFields } from './sitemap';
import { googleplayTopChartsFields } from './topCharts';

export const googleplayDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["googleplay"],
			},
		},
		options: [
			{
				name: "App Data Safety",
				value: "appDataSafety",
				action: "Get app data safety",
				description: "Get a Google Play app's data safety declaration by app ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/app/data-safety",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "security_practices",
								},
							},
						],
					},
				},
			},
			{
				name: "App Details",
				value: "app",
				action: "Get app details",
				description: "Get a Google Play app's full store record by app ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/app",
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
				name: "App Permissions",
				value: "appPermissions",
				action: "Get app permissions",
				description: "Get the Android permissions a Google Play app asks for, by app ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/app/permissions",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "groups",
								},
							},
						],
					},
				},
			},
			{
				name: "App Reviews",
				value: "appReviews",
				action: "Get app reviews",
				description: "Get a Google Play app's user reviews by app ID, sorted by newest, most relevant or highest rated ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/app/reviews",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "reviews",
								},
							},
						],
					},
				},
			},
			{
				name: "App Search",
				value: "apps",
				action: "Get app search",
				description: "Search Google Play apps and games by keyword, optionally free or paid only ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/apps",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "apps",
								},
							},
						],
					},
				},
			},
			{
				name: "Bulk App Details",
				value: "appsBulk",
				action: "Get bulk app details",
				description: "Get the full store records of up to 100 Google Play apps in one request, by app ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/apps/bulk",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "apps",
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
				description: "List Google Play's app, game and kids categories ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/categories",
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
				name: "Developer Apps",
				value: "developerApps",
				action: "Get developer apps",
				description: "Get every app a Google Play developer publishes, by developer ID or name ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/developer/apps",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "apps",
								},
							},
						],
					},
				},
			},
			{
				name: "Search Suggestions",
				value: "autocomplete",
				action: "Search suggestions",
				description: "Get Google Play's search suggestions for a partial query ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/autocomplete",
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
				name: "Similar Apps",
				value: "appSimilar",
				action: "Get similar apps",
				description: "Get the apps Google Play lists as similar to an app, by app ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/app/similar",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "apps",
								},
							},
						],
					},
				},
			},
			{
				name: "Sitemap",
				value: "sitemap",
				action: "Get sitemap",
				description: "List every app in Google Play, one sitemap file per request ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/sitemap",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "items",
								},
							},
						],
					},
				},
			},
			{
				name: "Top Charts",
				value: "topCharts",
				action: "Get top charts",
				description: "Get Google Play's top free, top paid or top grossing chart for any category and country ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleplay/top-charts",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "apps",
								},
							},
						],
					},
				},
			},
		],
		default: "appDataSafety",
	},
	...googleplayAppDataSafetyFields,
	...googleplayAppFields,
	...googleplayAppPermissionsFields,
	...googleplayAppReviewsFields,
	...googleplayAppsFields,
	...googleplayAppsBulkFields,
	...googleplayCategoriesFields,
	...googleplayDeveloperAppsFields,
	...googleplayAutocompleteFields,
	...googleplayAppSimilarFields,
	...googleplaySitemapFields,
	...googleplayTopChartsFields,
];
