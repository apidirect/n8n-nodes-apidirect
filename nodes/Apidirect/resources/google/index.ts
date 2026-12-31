// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { googleAiModeFields } from './aiMode';
import { googleWebAiOverviewFields } from './webAiOverview';
import { googleWebAutocompleteFields } from './webAutocomplete';
import { googleForumPostsFields } from './forumPosts';
import { googleWebImagesFields } from './webImages';
import { googleNewsArticlesFields } from './newsArticles';
import { googlePlacesDetailsFields } from './placesDetails';
import { googlePlacesPhotosFields } from './placesPhotos';
import { googlePlacesReviewsFields } from './placesReviews';
import { googlePlacesSearchFields } from './placesSearch';
import { googleWebShoppingFields } from './webShopping';
import { googleWebShortsFields } from './webShorts';
import { googleWebSearchFields } from './webSearch';

export const googleDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["google"],
			},
		},
		options: [
			{
				name: "AI Mode",
				value: "aiMode",
				action: "Ask AI mode",
				description: "Send a prompt to Google's AI Mode and get a structured conversational reply with citation links ($0.005 per request)",
				routing: {
					request: {
						method: "POST",
						url: "/web/ai-mode",
					},
				},
			},
			{
				name: "AI Overview",
				value: "webAiOverview",
				action: "Get ai overview",
				description: "Get the AI Overview Google shows for a search ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/web/ai-overview",
					},
				},
			},
			{
				name: "Autocomplete",
				value: "webAutocomplete",
				action: "Get autocomplete",
				description: "Get the searches Google suggests for a word or the start of a phrase ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/web/autocomplete",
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
				name: "Forum Posts",
				value: "forumPosts",
				action: "Search forum posts",
				description: "Search forum posts across the web including discussion boards, Q&A sites, and community forums ($0.008 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/forums/posts",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "posts",
								},
							},
						],
					},
				},
			},
			{
				name: "Image Search",
				value: "webImages",
				action: "Get image search",
				description: "Search Google Images by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/web/images",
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
				name: "News Articles",
				value: "newsArticles",
				action: "Search news articles",
				description: "Search news articles from thousands of sources worldwide ($0.008 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/news/articles",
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
				name: "Place Details",
				value: "placesDetails",
				action: "Get place details",
				description: "Get full details for a Google Maps place by place_id ($0.003 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/places/details",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "place",
								},
							},
						],
					},
				},
			},
			{
				name: "Place Photos",
				value: "placesPhotos",
				action: "Get place photos",
				description: "Get photos and videos for a Google Maps place by place_id ($0.01 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/places/photos",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "photos",
								},
							},
						],
					},
				},
			},
			{
				name: "Place Reviews",
				value: "placesReviews",
				action: "Get place reviews",
				description: "Get user reviews for a Google Maps place by place_id ($0.01 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/places/reviews",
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
				name: "Places Search",
				value: "placesSearch",
				action: "Search places",
				description: "Search Google Maps places — local businesses, restaurants, hotels, shops and points of interest — by free-text query ($0.01 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/places/search",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "places",
								},
							},
						],
					},
				},
			},
			{
				name: "Shopping Search",
				value: "webShopping",
				action: "Get shopping search",
				description: "Search products on Google Shopping by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/web/shopping",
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
				name: "Short Video Search",
				value: "webShorts",
				action: "Get short video search",
				description: "Search short videos on Google by keyword, across platforms such as YouTube, TikTok, Instagram and Facebook ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/web/shorts",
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
				value: "webSearch",
				action: "Search the web",
				description: "Real-time Google organic search results ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/web/search",
					},
				},
			},
		],
		default: "aiMode",
	},
	...googleAiModeFields,
	...googleWebAiOverviewFields,
	...googleWebAutocompleteFields,
	...googleForumPostsFields,
	...googleWebImagesFields,
	...googleNewsArticlesFields,
	...googlePlacesDetailsFields,
	...googlePlacesPhotosFields,
	...googlePlacesReviewsFields,
	...googlePlacesSearchFields,
	...googleWebShoppingFields,
	...googleWebShortsFields,
	...googleWebSearchFields,
];
