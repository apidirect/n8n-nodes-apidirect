// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { appstoreAppFields } from './app';
import { appstoreAppReviewsFields } from './appReviews';
import { appstoreAppsFields } from './apps';
import { appstoreAppsBulkFields } from './appsBulk';
import { appstoreCategoriesFields } from './categories';
import { appstoreAppDeveloperAppsFields } from './appDeveloperApps';
import { appstoreNewAppsFields } from './newApps';
import { appstoreSitemapFields } from './sitemap';
import { appstoreTopChartsFields } from './topCharts';

export const appstoreDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["appstore"],
			},
		},
		options: [
			{
				name: "App Details",
				value: "app",
				action: "Get app details",
				description: "Get one App Store app by its app ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/appstore/app",
					},
				},
			},
			{
				name: "App Reviews",
				value: "appReviews",
				action: "Get app reviews",
				description: "Get an App Store app's reviews, newest first, by app ID and storefront country ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/appstore/app/reviews",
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
				description: "Search the App Store by keyword in one storefront country ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/appstore/apps",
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
				description: "Get up to 200 App Store apps in one request by app ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/appstore/apps/bulk",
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
				description: "Get the list of App Store categories ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/appstore/categories",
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
				value: "appDeveloperApps",
				action: "Get developer apps",
				description: "Get all the App Store apps published by the developer of a given app ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/appstore/app/developer-apps",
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
				name: "New Apps",
				value: "newApps",
				action: "Get new apps",
				description: "Get the App Store's list of newly listed apps, one page at a time ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/appstore/new-apps",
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
				description: "Get the full App Store app catalog, one page at a time ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/appstore/sitemap",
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
				name: "Top Charts",
				value: "topCharts",
				action: "Get top charts",
				description: "Get an App Store chart for a storefront country: top free, top paid, top grossing or new apps, for iPhone or iPad, optionally in one category ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/appstore/top-charts",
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
		default: "app",
	},
	...appstoreAppFields,
	...appstoreAppReviewsFields,
	...appstoreAppsFields,
	...appstoreAppsBulkFields,
	...appstoreCategoriesFields,
	...appstoreAppDeveloperAppsFields,
	...appstoreNewAppsFields,
	...appstoreSitemapFields,
	...appstoreTopChartsFields,
];
