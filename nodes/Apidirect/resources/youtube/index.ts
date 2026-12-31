// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { youtubeChannelDetailsFields } from './channelDetails';
import { youtubeChannelShortsFields } from './channelShorts';
import { youtubeChannelVideosFields } from './channelVideos';
import { youtubePlaylistVideosFields } from './playlistVideos';
import { youtubeVideoRelatedFields } from './videoRelated';
import { youtubeChannelsFields } from './channels';
import { youtubeVideosFields } from './videos';
import { youtubeCommentsFields } from './comments';
import { youtubeVideoDetailsFields } from './videoDetails';
import { youtubeVideoTranscriptFields } from './videoTranscript';

export const youtubeDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["youtube"],
			},
		},
		options: [
			{
				name: "Channel Details",
				value: "channelDetails",
				action: "Get channel details",
				description: "Get detailed information about a YouTube channel by channel ID, URL, or name/handle ($0.002 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/youtube/channel",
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
				name: "Channel Shorts",
				value: "channelShorts",
				action: "Get channel shorts",
				description: "Get a YouTube channel's Shorts by channel URL, channel ID or @handle ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/youtube/channel/shorts",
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
				name: "Channel Videos",
				value: "channelVideos",
				action: "Get channel videos",
				description: "Get a YouTube channel's videos, newest first, by channel URL, channel ID or @handle ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/youtube/channel/videos",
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
				name: "Playlist Videos",
				value: "playlistVideos",
				action: "Get playlist videos",
				description: "Get the videos in a YouTube playlist, in playlist order, by playlist URL or playlist ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/youtube/playlist/videos",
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
				name: "Related Videos",
				value: "videoRelated",
				action: "Get related videos",
				description: "Get the videos related to a YouTube video by video URL or video ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/youtube/video/related",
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
				name: "Search Channels",
				value: "channels",
				action: "Search channels",
				description: "Search YouTube channels by keyword ($0.003 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/youtube/channels",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "channels",
								},
							},
						],
					},
				},
			},
			{
				name: "Search Videos",
				value: "videos",
				action: "Search videos",
				description: "Search YouTube videos by keyword ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/youtube/posts",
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
				name: "Video Comments",
				value: "comments",
				action: "Get video comments",
				description: "Get comments from any YouTube video by URL ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/youtube/comments",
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
				value: "videoDetails",
				action: "Get video details",
				description: "Get detailed information about a YouTube video by URL or video ID ($0.002 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/youtube/video",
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
				name: "Video Transcript",
				value: "videoTranscript",
				action: "Get video transcript",
				description: "Get a YouTube video's transcript by video URL or video ID, with an optional language ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/youtube/video/transcript",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "segments",
								},
							},
						],
					},
				},
			},
		],
		default: "channelDetails",
	},
	...youtubeChannelDetailsFields,
	...youtubeChannelShortsFields,
	...youtubeChannelVideosFields,
	...youtubePlaylistVideosFields,
	...youtubeVideoRelatedFields,
	...youtubeChannelsFields,
	...youtubeVideosFields,
	...youtubeCommentsFields,
	...youtubeVideoDetailsFields,
	...youtubeVideoTranscriptFields,
];
