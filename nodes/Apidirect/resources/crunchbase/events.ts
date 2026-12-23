// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseEventsFields: INodeProperties[] = [
	{
		displayName: "Name",
		name: "name",
		type: "string",
		default: "",
		description: "Text to match in the name. Provide exactly one of: Name.",
		routing: {
			send: {
				type: "query",
				property: "name",
			},
		},
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["events"],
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
				operation: ["events"],
			},
		},
		options: [
			{
				displayName: "Category",
				name: "category",
				type: "string",
				default: "",
				description: "Industry name (e.g. FinTech), permalink or UUID",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
			{
				displayName: "Location",
				name: "location",
				type: "string",
				default: "",
				description: "Place name (e.g. San Francisco, Germany or Berlin, Germany), location permalink or UUID",
				routing: {
					send: {
						type: "query",
						property: "location",
					},
				},
			},
			{
				displayName: "Name Match",
				name: "nameMatch",
				type: "options",
				options: [
					{
						name: "Contains",
						value: "contains",
					},
					{
						name: "Starts",
						value: "starts",
					},
				],
				default: "contains",
				description: "Whether name matches a whole word anywhere in the name, or the start of the name: contains (default), starts",
				routing: {
					send: {
						type: "query",
						property: "name_match",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 15 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Rank",
						value: "rank",
					},
					{
						name: "Starts",
						value: "starts",
					},
					{
						name: "Starts Desc",
						value: "starts_desc",
					},
				],
				default: "rank",
				description: "Sort order (rank puts the highest-ranked first): rank (default), starts, starts_desc",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Starts After",
				name: "startsAfter",
				type: "string",
				default: "",
				description: "Starts on or after this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "starts_after",
					},
				},
			},
			{
				displayName: "Starts Before",
				name: "startsBefore",
				type: "string",
				default: "",
				description: "Starts on or before this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "starts_before",
					},
				},
			},
		],
	},
];
