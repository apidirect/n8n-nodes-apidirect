// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const producthuntPostsFields: INodeProperties[] = [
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
				operation: ["posts"],
			},
		},
		options: [
			{
				displayName: "Date",
				name: "date",
				type: "string",
				default: "",
				description: "Leaderboard date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "date",
					},
				},
			},
			{
				displayName: "Day",
				name: "day",
				type: "number",
				default: 0,
				description: "Day of the month, for a daily leaderboard",
				routing: {
					send: {
						type: "query",
						property: "day",
					},
				},
			},
			{
				displayName: "Featured",
				name: "featured",
				type: "boolean",
				default: true,
				description: "Whether to list only featured launches, or false to list every launch posted (default: true)",
				routing: {
					send: {
						type: "query",
						property: "featured",
					},
				},
			},
			{
				displayName: "Month",
				name: "month",
				type: "number",
				default: 0,
				description: "Leaderboard month as a number (e.g. 12)",
				routing: {
					send: {
						type: "query",
						property: "month",
					},
				},
			},
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number, 1-10 (default: 1)",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Period",
				name: "period",
				type: "options",
				options: [
					{
						name: "Daily",
						value: "daily",
					},
					{
						name: "Monthly",
						value: "monthly",
					},
					{
						name: "Weekly",
						value: "weekly",
					},
					{
						name: "Yearly",
						value: "yearly",
					},
				],
				default: "daily",
				description: "Leaderboard period: daily (default), weekly, monthly, yearly",
				routing: {
					send: {
						type: "query",
						property: "period",
					},
				},
			},
			{
				displayName: "Week",
				name: "week",
				type: "number",
				default: 0,
				description: "ISO week number, for a weekly leaderboard",
				routing: {
					send: {
						type: "query",
						property: "week",
					},
				},
			},
			{
				displayName: "Year",
				name: "year",
				type: "number",
				default: 0,
				description: "Leaderboard year (e.g. 2026)",
				routing: {
					send: {
						type: "query",
						property: "year",
					},
				},
			},
		],
	},
];
