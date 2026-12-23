// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const quoraSpacePeopleFields: INodeProperties[] = [
	{
		displayName: "Space",
		name: "space",
		type: "string",
		default: "",
		description: "Space name from the Space link (e.g. pythonprogramming), the Space link or the numeric Space ID",
		routing: {
			send: {
				type: "query",
				property: "space",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["quora"],
				operation: ["spacePeople"],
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
				operation: ["spacePeople"],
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
			{
				displayName: "Role",
				name: "role",
				type: "options",
				options: [
					{
						name: "Admins",
						value: "admins",
					},
					{
						name: "Contributors",
						value: "contributors",
					},
					{
						name: "Followers",
						value: "followers",
					},
					{
						name: "Moderators",
						value: "moderators",
					},
				],
				default: "admins",
				description: "Role of the people to return: admins (default), moderators, contributors, followers",
				routing: {
					send: {
						type: "query",
						property: "role",
					},
				},
			},
		],
	},
];
