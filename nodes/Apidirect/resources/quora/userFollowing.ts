// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const quoraUserFollowingFields: INodeProperties[] = [
	{
		displayName: "Username",
		name: "username",
		type: "string",
		default: "",
		description: "Profile name from the profile link (e.g. Adam-DAngelo), the profile link or the numeric user ID",
		routing: {
			send: {
				type: "query",
				property: "username",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["quora"],
				operation: ["userFollowing"],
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
				resource: ["quora"],
				operation: ["userFollowing"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 10 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Type",
				name: "type",
				type: "options",
				options: [
					{
						name: "People",
						value: "people",
					},
					{
						name: "Questions",
						value: "questions",
					},
					{
						name: "Spaces",
						value: "spaces",
					},
					{
						name: "Topics",
						value: "topics",
					},
				],
				default: "people",
				description: "Kind of items to return: people (default), topics, spaces, questions",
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
