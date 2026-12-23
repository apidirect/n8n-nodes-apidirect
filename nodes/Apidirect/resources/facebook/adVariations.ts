// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const facebookAdVariationsFields: INodeProperties[] = [
	{
		displayName: "Collation ID",
		name: "collationId",
		type: "string",
		default: "",
		description: "Collation_id of an ad from Ad Library Search",
		routing: {
			send: {
				type: "query",
				property: "collation_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["facebook"],
				operation: ["adVariations"],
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
				resource: ["facebook"],
				operation: ["adVariations"],
			},
		},
		options: [
			{
				displayName: "Active Status",
				name: "activeStatus",
				type: "options",
				options: [
					{
						name: "Active",
						value: "active",
					},
					{
						name: "All",
						value: "all",
					},
					{
						name: "Inactive",
						value: "inactive",
					},
				],
				default: "all",
				description: "Whether the versions are still running: active, inactive, all (default)",
				routing: {
					send: {
						type: "query",
						property: "active_status",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "ALL",
				description: "Country where the versions were delivered, as a 2-letter code (e.g. US) or ALL (default: ALL)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page fetched is billed as one request.",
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
