// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const twitchChannelVideosFields: INodeProperties[] = [
	{
		displayName: "Username",
		name: "username",
		type: "string",
		default: "",
		description: "Channel username, as in twitch.tv/&lt;username&gt; (e.g. pokimane)",
		routing: {
			send: {
				type: "query",
				property: "username",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["twitch"],
				operation: ["channelVideos"],
			},
		},
	},
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["twitch"],
				operation: ["channelVideos"],
			},
		},
		options: [
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Most Viewed",
						value: "most_viewed",
					},
					{
						name: "Newest",
						value: "newest",
					},
				],
				default: "newest",
				description: "Order of the videos: newest (default), most_viewed",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Type",
				name: "type",
				type: "options",
				options: [
					{
						name: "All",
						value: "all",
					},
					{
						name: "Archive",
						value: "archive",
					},
					{
						name: "Highlight",
						value: "highlight",
					},
					{
						name: "Upload",
						value: "upload",
					},
				],
				default: "archive",
				description: "Kind of video to return: archive (default), highlight, upload, all",
				routing: {
					send: {
						type: "query",
						property: "type",
					},
				},
			},
		],
	},
];
