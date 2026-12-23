// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseEventListFields: INodeProperties[] = [
	{
		displayName: "Event",
		name: "event",
		type: "string",
		default: "",
		description: "Event permalink (e.g. africa-mice-summit-2026), UUID, Crunchbase URL or name",
		routing: {
			send: {
				type: "query",
				property: "event",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["eventList"],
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
				operation: ["eventList"],
			},
		},
		options: [
			{
				displayName: "List",
				name: "list",
				type: "options",
				options: [
					{
						name: "Contestants",
						value: "contestants",
					},
					{
						name: "Exhibitors",
						value: "exhibitors",
					},
					{
						name: "Hubs",
						value: "hubs",
					},
					{
						name: "Speakers",
						value: "speakers",
					},
					{
						name: "Sponsors",
						value: "sponsors",
					},
				],
				default: "speakers",
				description: "Which list on the event to return: speakers (default), sponsors, exhibitors, contestants, hubs",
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
