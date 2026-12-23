// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseNewsFields: INodeProperties[] = [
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
				operation: ["news"],
			},
		},
		options: [
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number (default: 1). Each page returns up to 50 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Published After",
				name: "publishedAfter",
				type: "string",
				default: "",
				description: "Published on or after this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "published_after",
					},
				},
			},
			{
				displayName: "Published Before",
				name: "publishedBefore",
				type: "string",
				default: "",
				description: "Published on or before this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "published_before",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Words to search for in the articles (e.g. series A)",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
			{
				displayName: "Section",
				name: "section",
				type: "string",
				default: "",
				description: "Section name or slug (e.g. Fintech or venture)",
				routing: {
					send: {
						type: "query",
						property: "section",
					},
				},
			},
		],
	},
];
