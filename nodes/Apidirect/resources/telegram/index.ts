// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { telegramChannelFields } from './channel';
import { telegramChannelPostsFields } from './channelPosts';
import { telegramChannelSearchFields } from './channelSearch';
import { telegramPostCommentsFields } from './postComments';
import { telegramPostFields } from './post';

export const telegramDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["telegram"],
			},
		},
		options: [
			{
				name: "Channel Details",
				value: "channel",
				action: "Get channel details",
				description: "Get a public Telegram channel by username or t.me link ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/telegram/channel",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "channel",
								},
							},
						],
					},
				},
			},
			{
				name: "Channel Posts",
				value: "channelPosts",
				action: "Get channel posts",
				description: "Get a public Telegram channel's posts, newest first ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/telegram/channel/posts",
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
				name: "Channel Search",
				value: "channelSearch",
				action: "Get channel search",
				description: "Search the posts of a public Telegram channel by keyword or hashtag ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/telegram/channel/search",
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
				name: "Post Comments",
				value: "postComments",
				action: "Get post comments",
				description: "Get the comments on a public Telegram channel post by its link ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/telegram/post/comments",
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
				name: "Post Details",
				value: "post",
				action: "Get post details",
				description: "Get a single post from a public Telegram channel by its link ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/telegram/post",
					},
				},
			},
		],
		default: "channel",
	},
	...telegramChannelFields,
	...telegramChannelPostsFields,
	...telegramChannelSearchFields,
	...telegramPostCommentsFields,
	...telegramPostFields,
];
