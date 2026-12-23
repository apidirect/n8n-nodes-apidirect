// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbasePersonListFields: INodeProperties[] = [
	{
		displayName: "Person",
		name: "person",
		type: "string",
		default: "",
		description: "Person permalink (e.g. brian-chesky), UUID, Crunchbase URL or name",
		routing: {
			send: {
				type: "query",
				property: "person",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["personList"],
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
				resource: ["crunchbase"],
				operation: ["personList"],
			},
		},
		options: [
			{
				displayName: "List",
				name: "list",
				type: "options",
				options: [
					{
						name: "Board Roles",
						value: "board_roles",
					},
					{
						name: "Education",
						value: "education",
					},
					{
						name: "Events",
						value: "events",
					},
					{
						name: "Exits",
						value: "exits",
					},
					{
						name: "Hubs",
						value: "hubs",
					},
					{
						name: "Investments",
						value: "investments",
					},
					{
						name: "Jobs",
						value: "jobs",
					},
					{
						name: "News",
						value: "news",
					},
					{
						name: "Partner Investments",
						value: "partner_investments",
					},
					{
						name: "Past Board Roles",
						value: "past_board_roles",
					},
					{
						name: "Past Jobs",
						value: "past_jobs",
					},
				],
				default: "jobs",
				description: "Which list on the person profile to return: jobs (default), past_jobs, board_roles, past_board_roles, education, investments, partner_investments, exits, events, hubs, news",
				routing: {
					send: {
						type: "query",
						property: "list",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 10 results. Each page fetched is billed as one request.",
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
