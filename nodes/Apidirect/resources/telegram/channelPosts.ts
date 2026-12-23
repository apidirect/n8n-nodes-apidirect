// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const telegramChannelPostsFields: INodeProperties[] = [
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
				operation: ["channelPosts"],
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
				operation: ["channelPosts"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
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
