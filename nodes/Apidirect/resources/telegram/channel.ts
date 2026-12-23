// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const telegramChannelFields: INodeProperties[] = [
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
				operation: ["channel"],
			},
		},
	},
];
