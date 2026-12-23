// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const producthuntDiscussionFields: INodeProperties[] = [
	{
		displayName: "Slug",
		name: "slug",
		type: "string",
		default: "",
		description: "Thread slug, the last part of producthunt.com/p/&lt;forum&gt;/&lt;slug&gt;",
		routing: {
			send: {
				type: "query",
				property: "slug",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["producthunt"],
				operation: ["discussion"],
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
				resource: ["producthunt"],
				operation: ["discussion"],
			},
		},
		options: [
			{
				displayName: "Forum",
				name: "forum",
				type: "string",
				default: "",
				description: "Forum slug, the part between /p/ and the thread slug",
				routing: {
					send: {
						type: "query",
						property: "forum",
					},
				},
			},
			{
				displayName: "Path",
				name: "path",
				type: "string",
				default: "",
				description: "Full thread path, as in /p/&lt;forum&gt;/&lt;slug&gt;",
				routing: {
					send: {
						type: "query",
						property: "path",
					},
				},
			},
		],
	},
];
