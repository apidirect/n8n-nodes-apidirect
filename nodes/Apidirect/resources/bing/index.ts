// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { bingImagesFields } from './images';
import { bingNewsFields } from './news';
import { bingShoppingFields } from './shopping';
import { bingVideosFields } from './videos';
import { bingSearchFields } from './search';

export const bingDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["bing"],
			},
		},
		options: [
			{
				name: "Image Search",
				value: "images",
				action: "Get image search",
				description: "Search Bing Images by keyword ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/bing/images",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "images",
								},
							},
						],
					},
				},
			},
			{
				name: "News Search",
				value: "news",
				action: "Get news search",
				description: "Search Bing News by keyword ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/bing/news",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "articles",
								},
							},
						],
					},
				},
			},
			{
				name: "Shopping Search",
				value: "shopping",
				action: "Get shopping search",
				description: "Search products on Bing Shopping by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/bing/shopping",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "products",
								},
							},
						],
					},
				},
			},
			{
				name: "Video Search",
				value: "videos",
				action: "Get video search",
				description: "Search videos on Bing by keyword, across platforms such as YouTube and TikTok ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/bing/videos",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "videos",
								},
							},
						],
					},
				},
			},
			{
				name: "Web Search",
				value: "search",
				action: "Get web search",
				description: "Search the web on Bing by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/bing/search",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "results",
								},
							},
						],
					},
				},
			},
		],
		default: "images",
	},
	...bingImagesFields,
	...bingNewsFields,
	...bingShoppingFields,
	...bingVideosFields,
	...bingSearchFields,
];
