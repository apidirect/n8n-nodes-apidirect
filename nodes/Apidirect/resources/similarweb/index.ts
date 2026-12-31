// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { similarwebAmazonCategoriesFields } from './amazonCategories';
import { similarwebAmazonTopBrandsFields } from './amazonTopBrands';
import { similarwebAppCategoriesFields } from './appCategories';
import { similarwebAppFields } from './app';
import { similarwebAutocompleteFields } from './autocomplete';
import { similarwebBrowserShareFields } from './browserShare';
import { similarwebCompanyFields } from './company';
import { similarwebDeviceShareFields } from './deviceShare';
import { similarwebSearchFields } from './search';
import { similarwebSerpVolatilityFields } from './serpVolatility';
import { similarwebWebsiteSimilarFields } from './websiteSimilar';
import { similarwebTechnologyFields } from './technology';
import { similarwebTopAppsFields } from './topApps';
import { similarwebTopWebsitesFields } from './topWebsites';
import { similarwebTrendingAppsFields } from './trendingApps';
import { similarwebTrendingWebsitesFields } from './trendingWebsites';
import { similarwebWebsiteAiTrafficFields } from './websiteAiTraffic';
import { similarwebCategoriesFields } from './categories';
import { similarwebWebsiteCompetitorsFields } from './websiteCompetitors';
import { similarwebWebsiteFields } from './website';

export const similarwebDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["similarweb"],
			},
		},
		options: [
			{
				name: "Amazon Categories",
				value: "amazonCategories",
				action: "Get amazon categories",
				description: "Get the Amazon categories and subcategories that Similarweb's Amazon data covers in one country, each with its category ID, name and slug ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/amazon/categories",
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
				name: "Amazon Top Brands",
				value: "amazonTopBrands",
				action: "Get amazon top brands",
				description: "Get Similarweb's market data for Amazon in one country, for all categories or one ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/amazon/top-brands",
					},
				},
			},
			{
				name: "App Categories",
				value: "appCategories",
				action: "Get app categories",
				description: "Get the countries, app categories and subcategories that Similarweb covers for Google Play and the App Store ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/app-categories",
					},
				},
			},
			{
				name: "App Details",
				value: "app",
				action: "Get app details",
				description: "Get a Google Play or App Store app's Similarweb data by URL or app ID ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/app",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "app",
								},
							},
						],
					},
				},
			},
			{
				name: "Autocomplete",
				value: "autocomplete",
				action: "Get autocomplete",
				description: "Get Similarweb's suggestions for the start of a domain, brand or app name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/autocomplete",
					},
				},
			},
			{
				name: "Browser Market Share",
				value: "browserShare",
				action: "Get browser market share",
				description: "Get browser market share worldwide or in one country ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/browser-share",
					},
				},
			},
			{
				name: "Company Details",
				value: "company",
				action: "Get company details",
				description: "Get a company's Similarweb profile by domain or URL ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/company",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "company",
								},
							},
						],
					},
				},
			},
			{
				name: "Device Market Share",
				value: "deviceShare",
				action: "Get device market share",
				description: "Get the share of web traffic from mobile, desktop and tablet devices, worldwide or in one country ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/device-share",
					},
				},
			},
			{
				name: "Search",
				value: "search",
				action: "Search",
				description: "Search Similarweb by keyword, brand or domain ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/search",
					},
				},
			},
			{
				name: "SERP Volatility",
				value: "serpVolatility",
				action: "Get serp volatility",
				description: "Get Similarweb's volatility index for Google search results ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/serp-volatility",
					},
				},
			},
			{
				name: "Similar Websites",
				value: "websiteSimilar",
				action: "Get similar websites",
				description: "Get websites similar to a domain or URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/website/similar",
					},
				},
			},
			{
				name: "Technology Details",
				value: "technology",
				action: "Get technology details",
				description: "Get Similarweb's data on a web technology by name or slug ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/technology",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "technology",
								},
							},
						],
					},
				},
			},
			{
				name: "Top Apps",
				value: "topApps",
				action: "Get top apps",
				description: "Get a Google Play or App Store chart for a country: top free, top paid or top grossing ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/top-apps",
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
				name: "Top Websites",
				value: "topWebsites",
				action: "Get top websites",
				description: "Get Similarweb's ranking of the most visited websites, worldwide or in one country ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/top-websites",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "websites",
								},
							},
						],
					},
				},
			},
			{
				name: "Trending Apps",
				value: "trendingApps",
				action: "Get trending apps",
				description: "Get the apps that moved most in a Google Play or App Store chart ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/trending-apps",
					},
				},
			},
			{
				name: "Trending Websites",
				value: "trendingWebsites",
				action: "Get trending websites",
				description: "Get the websites that moved most in Similarweb's ranking, worldwide or in one country ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/trending-websites",
					},
				},
			},
			{
				name: "Website AI Traffic",
				value: "websiteAiTraffic",
				action: "Get website ai traffic",
				description: "Get the visits a website receives from AI chatbots, by domain or URL ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/website/ai-traffic",
					},
				},
			},
			{
				name: "Website Categories",
				value: "categories",
				action: "Get website categories",
				description: "Get the countries, website categories and subcategories that Similarweb's website rankings cover ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/categories",
					},
				},
			},
			{
				name: "Website Competitors",
				value: "websiteCompetitors",
				action: "Get website competitors",
				description: "Get a website's closest competitors on Similarweb by domain or URL ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/website/competitors",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "competitors",
								},
							},
						],
					},
				},
			},
			{
				name: "Website Traffic",
				value: "website",
				action: "Get website traffic",
				description: "Get Similarweb's traffic data for a website by domain or URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/similarweb/website",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "website",
								},
							},
						],
					},
				},
			},
		],
		default: "amazonCategories",
	},
	...similarwebAmazonCategoriesFields,
	...similarwebAmazonTopBrandsFields,
	...similarwebAppCategoriesFields,
	...similarwebAppFields,
	...similarwebAutocompleteFields,
	...similarwebBrowserShareFields,
	...similarwebCompanyFields,
	...similarwebDeviceShareFields,
	...similarwebSearchFields,
	...similarwebSerpVolatilityFields,
	...similarwebWebsiteSimilarFields,
	...similarwebTechnologyFields,
	...similarwebTopAppsFields,
	...similarwebTopWebsitesFields,
	...similarwebTrendingAppsFields,
	...similarwebTrendingWebsitesFields,
	...similarwebWebsiteAiTrafficFields,
	...similarwebCategoriesFields,
	...similarwebWebsiteCompetitorsFields,
	...similarwebWebsiteFields,
];
