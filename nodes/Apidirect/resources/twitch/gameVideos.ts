// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const twitchGameVideosFields: INodeProperties[] = [
	{
		displayName: "Name",
		name: "name",
		type: "string",
		default: "",
		description: "Exact game or category name (e.g. Just Chatting)",
		routing: {
			send: {
				type: "query",
				property: "name",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["twitch"],
				operation: ["gameVideos"],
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
				operation: ["gameVideos"],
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
				default: "most_viewed",
				description: "Order of the videos: most_viewed (default), newest",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
		],
	},
];
