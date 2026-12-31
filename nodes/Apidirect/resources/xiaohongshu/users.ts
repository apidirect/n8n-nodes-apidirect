// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const xiaohongshuUsersFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Search keyword",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["xiaohongshu"],
				operation: ["users"],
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
				resource: ["xiaohongshu"],
				operation: ["users"],
			},
		},
		options: [
			{
				displayName: "Followers",
				name: "followers",
				type: "options",
				options: [
					{
						name: "100 To 1k",
						value: "100_to_1k",
					},
					{
						name: "10k To 100k",
						value: "10k_to_100k",
					},
					{
						name: "1k To 10k",
						value: "1k_to_10k",
					},
					{
						name: "Default",
						value: "",
					},
					{
						name: "Over 100k",
						value: "over_100k",
					},
				],
				default: "",
				description: "Follower count range of the users to return: 100_to_1k, 1k_to_10k, 10k_to_100k, over_100k",
				routing: {
					send: {
						type: "query",
						property: "followers",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-15 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "User Type",
				name: "userType",
				type: "options",
				options: [
					{
						name: "Business",
						value: "business",
					},
					{
						name: "Default",
						value: "",
					},
					{
						name: "General",
						value: "general",
					},
					{
						name: "Verified Individual",
						value: "verified_individual",
					},
				],
				default: "",
				description: "Type of account to return: general, verified_individual, business",
				routing: {
					send: {
						type: "query",
						property: "user_type",
					},
				},
			},
		],
	},
];
