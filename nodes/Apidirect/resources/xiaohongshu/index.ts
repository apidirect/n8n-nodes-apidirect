// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { xiaohongshuNoteCommentsFields } from './noteComments';
import { xiaohongshuNoteFields } from './note';
import { xiaohongshuAutocompleteFields } from './autocomplete';
import { xiaohongshuTrendingFields } from './trending';
import { xiaohongshuTrendingSearchesFields } from './trendingSearches';
import { xiaohongshuUserFollowersFields } from './userFollowers';
import { xiaohongshuUserFollowingFields } from './userFollowing';
import { xiaohongshuUserFields } from './user';
import { xiaohongshuUsersFields } from './users';

export const xiaohongshuDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["xiaohongshu"],
			},
		},
		options: [
			{
				name: "Note Comments",
				value: "noteComments",
				action: "Get note comments",
				description: "Get the comments on a Xiaohongshu note by URL or note ID ($0.017 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/xiaohongshu/note/comments",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "comments",
								},
							},
						],
					},
				},
			},
			{
				name: "Note Details",
				value: "note",
				action: "Get note details",
				description: "Get a Xiaohongshu note by URL or note ID ($0.017 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/xiaohongshu/note",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "note",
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
				description: "Get the suggestions Xiaohongshu shows as someone types a search ($0.017 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/xiaohongshu/autocomplete",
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
				name: "Trending Notes",
				value: "trending",
				action: "Get trending notes",
				description: "Get the notes trending on Xiaohongshu now ($0.017 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/xiaohongshu/trending",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "notes",
								},
							},
						],
					},
				},
			},
			{
				name: "Trending Searches",
				value: "trendingSearches",
				action: "Get trending searches",
				description: "Get the search terms trending on Xiaohongshu now, in ranked order ($0.017 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/xiaohongshu/trending/searches",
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
				name: "User Followers",
				value: "userFollowers",
				action: "Get user followers",
				description: "Get the followers of a Xiaohongshu user by profile URL or user ID ($0.017 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/xiaohongshu/user/followers",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "followers",
								},
							},
						],
					},
				},
			},
			{
				name: "User Following",
				value: "userFollowing",
				action: "Get user following",
				description: "Get the accounts a Xiaohongshu user follows, by profile URL or user ID ($0.017 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/xiaohongshu/user/following",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "following",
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
				description: "Get a Xiaohongshu user by profile URL or user ID ($0.017 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/xiaohongshu/user",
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
				name: "User Search",
				value: "users",
				action: "Get user search",
				description: "Search Xiaohongshu users by keyword ($0.017 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/xiaohongshu/users",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "users",
								},
							},
						],
					},
				},
			},
		],
		default: "noteComments",
	},
	...xiaohongshuNoteCommentsFields,
	...xiaohongshuNoteFields,
	...xiaohongshuAutocompleteFields,
	...xiaohongshuTrendingFields,
	...xiaohongshuTrendingSearchesFields,
	...xiaohongshuUserFollowersFields,
	...xiaohongshuUserFollowingFields,
	...xiaohongshuUserFields,
	...xiaohongshuUsersFields,
];
