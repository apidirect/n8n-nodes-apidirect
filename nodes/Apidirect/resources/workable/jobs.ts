// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const workableJobsFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Job title, skill or other keyword",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["workable"],
				operation: ["jobs"],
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
				resource: ["workable"],
				operation: ["jobs"],
			},
		},
		options: [
			{
				displayName: "Location",
				name: "location",
				type: "string",
				default: "",
				description: "City name (e.g. `London`)",
				routing: {
					send: {
						type: "query",
						property: "location",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-25 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Posted Ago",
				name: "postedAgo",
				type: "options",
				options: [
					{
						name: "14d",
						value: "14d",
					},
					{
						name: "1d",
						value: "1d",
					},
					{
						name: "30d",
						value: "30d",
					},
					{
						name: "3d",
						value: "3d",
					},
					{
						name: "7d",
						value: "7d",
					},
					{
						name: "Default",
						value: "",
					},
				],
				default: "",
				description: "Maximum age of the posting: 1d, 3d, 7d, 14d, 30d",
				routing: {
					send: {
						type: "query",
						property: "posted_ago",
					},
				},
			},
			{
				displayName: "Workplace Type",
				name: "workplaceType",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Hybrid",
						value: "hybrid",
					},
					{
						name: "Onsite",
						value: "onsite",
					},
					{
						name: "Remote",
						value: "remote",
					},
				],
				default: "",
				description: "Workplace type: remote, hybrid, onsite",
				routing: {
					send: {
						type: "query",
						property: "workplace_type",
					},
				},
			},
		],
	},
];
