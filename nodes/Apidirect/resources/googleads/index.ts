// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { googleadsAdFields } from './ad';
import { googleadsAdsFields } from './ads';
import { googleadsAutocompleteFields } from './autocomplete';
import { googleadsAdvertiserFields } from './advertiser';
import { googleadsAdvertisersFields } from './advertisers';
import { googleadsAdsPoliticalFields } from './adsPolitical';

export const googleadsDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["googleads"],
			},
		},
		options: [
			{
				name: "Ad Details",
				value: "ad",
				action: "Get ad details",
				description: "Get a Google ad by its Ads Transparency Center URL or creative ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleads/ad",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "ad",
								},
							},
						],
					},
				},
			},
			{
				name: "Advertiser Ads",
				value: "ads",
				action: "Get advertiser ads",
				description: "Get the ads an advertiser runs on Google, or the ads that point to a domain, most recently shown first ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/googleads/ads",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "ads",
								},
							},
						],
					},
				},
			},
			{
				name: "Advertiser Autocomplete",
				value: "autocomplete",
				action: "Get advertiser autocomplete",
				description: "Look up advertisers and domains in Google's Ads Transparency Center from a full or partial name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleads/autocomplete",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "advertisers",
								},
							},
						],
					},
				},
			},
			{
				name: "Advertiser Details",
				value: "advertiser",
				action: "Get advertiser details",
				description: "Get an advertiser from Google's Ads Transparency Center by URL or advertiser ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/googleads/advertiser",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "advertiser",
								},
							},
						],
					},
				},
			},
			{
				name: "Advertiser Search",
				value: "advertisers",
				action: "Get advertiser search",
				description: "Search advertisers in Google's Ads Transparency Center by name ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/googleads/advertisers",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "advertisers",
								},
							},
						],
					},
				},
			},
			{
				name: "Political Ads",
				value: "adsPolitical",
				action: "Get political ads",
				description: "Get the political ads shown on Google in a country, most recently shown first ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/googleads/ads/political",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "ads",
								},
							},
						],
					},
				},
			},
		],
		default: "ad",
	},
	...googleadsAdFields,
	...googleadsAdsFields,
	...googleadsAutocompleteFields,
	...googleadsAdvertiserFields,
	...googleadsAdvertisersFields,
	...googleadsAdsPoliticalFields,
];
