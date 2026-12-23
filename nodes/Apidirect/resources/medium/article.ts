// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const mediumArticleFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Article URL or ID (e.g. https://medium.com/signal-v-noise/reconsider-41adf356857f or 41adf356857f)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["medium"],
				operation: ["article"],
			},
		},
	},
];
