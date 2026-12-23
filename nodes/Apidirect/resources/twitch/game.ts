// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const twitchGameFields: INodeProperties[] = [
	{
		displayName: "Name",
		name: "name",
		type: "string",
		default: "",
		description: "Exact game or category name (e.g. VALORANT)",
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
				operation: ["game"],
			},
		},
	},
];
