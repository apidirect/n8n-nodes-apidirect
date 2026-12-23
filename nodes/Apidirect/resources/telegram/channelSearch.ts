// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const telegramChannelSearchFields: INodeProperties[] = [
	{
		displayName: "Channel",
		name: "channel",
		type: "string",
		default: "",
		description: "Public channel username (with or without @) or t.me link",
		routing: {
			send: {
				type: "query",
				property: "channel",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["telegram"],
				operation: ["channelSearch"],
			},
		},
	},
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Words to find in the channel's posts, or a #hashtag",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["telegram"],
				operation: ["channelSearch"],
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
				resource: ["telegram"],
				operation: ["channelSearch"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-2 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
		],
	},
];
