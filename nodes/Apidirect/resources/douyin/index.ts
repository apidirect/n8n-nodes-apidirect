// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { douyinCommentRepliesFields } from './commentReplies';
import { douyinHashtagFields } from './hashtag';
import { douyinMusicFields } from './music';
import { douyinVideoRelatedFields } from './videoRelated';
import { douyinTrendingFields } from './trending';
import { douyinUserFields } from './user';
import { douyinUsersFields } from './users';
import { douyinUserVideosFields } from './userVideos';
import { douyinVideoCommentsFields } from './videoComments';
import { douyinVideoFields } from './video';
import { douyinVideosFields } from './videos';

export const douyinDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["douyin"],
			},
		},
		options: [
			{
				name: "Comment Replies",
				value: "commentReplies",
				action: "Get comment replies",
				description: "Get the replies to a comment on a Douyin video by video URL or ID and comment ID ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/comment/replies",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "replies",
								},
							},
						],
					},
				},
			},
			{
				name: "Hashtag Details",
				value: "hashtag",
				action: "Get hashtag details",
				description: "Get a Douyin hashtag by page URL or hashtag ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/hashtag",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "hashtag",
								},
							},
						],
					},
				},
			},
			{
				name: "Music Details",
				value: "music",
				action: "Get music details",
				description: "Get a Douyin music track by music page URL or music ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/music",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "music",
								},
							},
						],
					},
				},
			},
			{
				name: "Related Videos",
				value: "videoRelated",
				action: "Get related videos",
				description: "Get the videos Douyin relates to a video, by URL or video ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/video/related",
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
				name: "Trending Searches",
				value: "trending",
				action: "Get trending searches",
				description: "Get the searches trending on Douyin now ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/trending",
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
				name: "User Profile",
				value: "user",
				action: "Get user profile",
				description: "Get a Douyin user's profile by profile URL or sec_uid ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/user",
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
				description: "Search Douyin users by keyword ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/users",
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
			{
				name: "User Videos",
				value: "userVideos",
				action: "Get user videos",
				description: "Get a Douyin user's videos, newest first, by profile URL or sec_uid ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/user/videos",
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
				name: "Video Comments",
				value: "videoComments",
				action: "Get video comments",
				description: "Get the top-level comments on a Douyin video by URL or video ID ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/video/comments",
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
				name: "Video Details",
				value: "video",
				action: "Get video details",
				description: "Get a Douyin video by URL or video ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/video",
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
				name: "Video Search",
				value: "videos",
				action: "Get video search",
				description: "Search Douyin videos by keyword ($0.0375 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/douyin/videos",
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
		],
		default: "commentReplies",
	},
	...douyinCommentRepliesFields,
	...douyinHashtagFields,
	...douyinMusicFields,
	...douyinVideoRelatedFields,
	...douyinTrendingFields,
	...douyinUserFields,
	...douyinUsersFields,
	...douyinUserVideosFields,
	...douyinVideoCommentsFields,
	...douyinVideoFields,
	...douyinVideosFields,
];
