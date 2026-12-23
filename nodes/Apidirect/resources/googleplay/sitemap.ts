// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googleplaySitemapFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["googleplay"],
				operation: ["sitemap"],
			},
		},
		options: [
			{
				displayName: "File",
				name: "file",
				type: "number",
				default: 0,
				description: "Sitemap file number, from 0 to file_count minus 1; leave out for the current generation and file count",
				routing: {
					send: {
						type: "query",
						property: "file",
					},
				},
			},
			{
				displayName: "File Count",
				name: "fileCount",
				type: "number",
				default: 0,
				description: "File count of that generation, from the same earlier call",
				routing: {
					send: {
						type: "query",
						property: "file_count",
					},
				},
			},
			{
				displayName: "Generation",
				name: "generation",
				type: "string",
				default: "",
				description: "Generation to read, the generation value of an earlier call (e.g. 2026-12-21_1797912123)",
				routing: {
					send: {
						type: "query",
						property: "generation",
					},
				},
			},
			{
				displayName: "Include Countries",
				name: "includeCountries",
				type: "boolean",
				default: false,
				description: "Whether to list the country codes of each app's store page versions",
				routing: {
					send: {
						type: "query",
						property: "include_countries",
					},
				},
			},
		],
	},
];
