// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const twitchGameClipsFields: INodeProperties[] = [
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
				operation: ["gameClips"],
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
				operation: ["gameClips"],
			},
		},
		options: [
			{
				displayName: "Period",
				name: "period",
				type: "options",
				options: [
					{
						name: "All Time",
						value: "all_time",
					},
					{
						name: "Last Day",
						value: "last_day",
					},
					{
						name: "Last Month",
						value: "last_month",
					},
					{
						name: "Last Week",
						value: "last_week",
					},
				],
				default: "last_week",
				description: "Time window the clips were made in: last_day, last_week (default), last_month, all_time",
				routing: {
					send: {
						type: "query",
						property: "period",
					},
				},
			},
		],
	},
];
