// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { twitchChannelClipsFields } from './channelClips';
import { twitchChannelFields } from './channel';
import { twitchChannelScheduleFields } from './channelSchedule';
import { twitchChannelsFields } from './channels';
import { twitchChannelStreamFields } from './channelStream';
import { twitchChannelVideosFields } from './channelVideos';
import { twitchGameClipsFields } from './gameClips';
import { twitchGameFields } from './game';
import { twitchGamesFields } from './games';
import { twitchGameVideosFields } from './gameVideos';
import { twitchTeamFields } from './team';
import { twitchTopGamesFields } from './topGames';
import { twitchTopStreamsFields } from './topStreams';

export const twitchDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["twitch"],
			},
		},
		options: [
			{
				name: "Channel Clips",
				value: "channelClips",
				action: "Get channel clips",
				description: "Get a Twitch channel's most viewed clips by username, for the last day, week, month or all time ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/channel/clips",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "clips",
								},
							},
						],
					},
				},
			},
			{
				name: "Channel Details",
				value: "channel",
				action: "Get channel details",
				description: "Get a Twitch channel's profile by username ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/channel",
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
				name: "Channel Schedule",
				value: "channelSchedule",
				action: "Get channel schedule",
				description: "Get a Twitch channel's stream schedule by username ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/channel/schedule",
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
			{
				name: "Channel Search",
				value: "channels",
				action: "Get channel search",
				description: "Search Twitch channels by name or keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/channels",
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
				name: "Channel Stream",
				value: "channelStream",
				action: "Get channel stream",
				description: "Check whether a Twitch channel is live by username ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/channel/stream",
					},
				},
			},
			{
				name: "Channel Videos",
				value: "channelVideos",
				action: "Get channel videos",
				description: "Get a Twitch channel's videos by username: past broadcasts, highlights, uploads or all ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/channel/videos",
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
				name: "Game Clips",
				value: "gameClips",
				action: "Get game clips",
				description: "Get the most viewed Twitch clips for a game or category across all channels, for the last day, week, month or all time ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/game/clips",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "clips",
								},
							},
						],
					},
				},
			},
			{
				name: "Game Details",
				value: "game",
				action: "Get game details",
				description: "Get a Twitch game or category by its exact name, with its top live streams ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/game",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "streams",
								},
							},
						],
					},
				},
			},
			{
				name: "Game Search",
				value: "games",
				action: "Get game search",
				description: "Search Twitch games and categories by name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/games",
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
				name: "Game Videos",
				value: "gameVideos",
				action: "Get game videos",
				description: "Get Twitch videos for a game or category across all channels, most viewed or newest first ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/game/videos",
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
				name: "Team Details",
				value: "team",
				action: "Get team details",
				description: "Get a Twitch team by name, with its member channels ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/team",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "members",
								},
							},
						],
					},
				},
			},
			{
				name: "Top Games",
				value: "topGames",
				action: "Get top games",
				description: "Get the 30 most watched games and categories on Twitch right now ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/top-games",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "games",
								},
							},
						],
					},
				},
			},
			{
				name: "Top Streams",
				value: "topStreams",
				action: "Get top streams",
				description: "Get the 30 most watched live streams on Twitch right now ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/twitch/top-streams",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "streams",
								},
							},
						],
					},
				},
			},
		],
		default: "channelClips",
	},
	...twitchChannelClipsFields,
	...twitchChannelFields,
	...twitchChannelScheduleFields,
	...twitchChannelsFields,
	...twitchChannelStreamFields,
	...twitchChannelVideosFields,
	...twitchGameClipsFields,
	...twitchGameFields,
	...twitchGamesFields,
	...twitchGameVideosFields,
	...twitchTeamFields,
	...twitchTopGamesFields,
	...twitchTopStreamsFields,
];
