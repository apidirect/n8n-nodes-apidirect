// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { snapchatLensFields } from './lens';
import { snapchatLensesFields } from './lenses';
import { snapchatSpotlightFields } from './spotlight';
import { snapchatTrendingFields } from './trending';
import { snapchatUserHighlightsFields } from './userHighlights';
import { snapchatUserLensesFields } from './userLenses';
import { snapchatUserFields } from './user';
import { snapchatUserStoriesFields } from './userStories';

export const snapchatDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["snapchat"],
			},
		},
		options: [
			{
				name: "Lens Details",
				value: "lens",
				action: "Get lens details",
				description: "Get a Snapchat lens by URL or UUID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/snapchat/lens",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "lens",
								},
							},
						],
					},
				},
			},
			{
				name: "Lens Directory",
				value: "lenses",
				action: "Get lens directory",
				description: "Get the lenses featured in Snapchat's lens directory, plus the list of lens categories ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/snapchat/lenses",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "lenses",
								},
							},
						],
					},
				},
			},
			{
				name: "Spotlight Details",
				value: "spotlight",
				action: "Get spotlight details",
				description: "Get a Snapchat Spotlight video by URL or story ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/snapchat/spotlight",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "video",
								},
							},
						],
					},
				},
			},
			{
				name: "Trending Spotlight",
				value: "trending",
				action: "Get trending spotlight",
				description: "Get the Spotlight videos trending on Snapchat right now ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/snapchat/trending",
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
				name: "User Highlights",
				value: "userHighlights",
				action: "Get user highlights",
				description: "Get the highlights on a public Snapchat profile by username ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/snapchat/user/highlights",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "curated_highlights",
								},
							},
						],
					},
				},
			},
			{
				name: "User Lenses",
				value: "userLenses",
				action: "Get user lenses",
				description: "Get the AR lenses a Snapchat account has published, by username ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/snapchat/user/lenses",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "lenses",
								},
							},
						],
					},
				},
			},
			{
				name: "User Profile",
				value: "user",
				action: "Get user profile",
				description: "Get a public Snapchat profile by username ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/snapchat/user",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "user",
								},
							},
						],
					},
				},
			},
			{
				name: "User Stories",
				value: "userStories",
				action: "Get user stories",
				description: "Get the current public story of a Snapchat account by username ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/snapchat/user/stories",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "stories",
								},
							},
						],
					},
				},
			},
		],
		default: "lens",
	},
	...snapchatLensFields,
	...snapchatLensesFields,
	...snapchatSpotlightFields,
	...snapchatTrendingFields,
	...snapchatUserHighlightsFields,
	...snapchatUserLensesFields,
	...snapchatUserFields,
	...snapchatUserStoriesFields,
];
