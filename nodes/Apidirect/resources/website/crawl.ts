// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const websiteCrawlFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "URL of the page to start from (e.g. `https://react.dev/learn`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["website"],
				operation: ["crawl"],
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
				resource: ["website"],
				operation: ["crawl"],
			},
		},
		options: [
			{
				displayName: "Exclude Patterns",
				name: "excludePatterns",
				type: "string",
				default: "",
				description: "Regular expressions for the URL paths to skip, comma-separated (e.g. `/blog/`)",
				routing: {
					send: {
						type: "query",
						property: "exclude_patterns",
					},
				},
			},
			{
				displayName: "Formats",
				name: "formats",
				type: "string",
				default: "markdown,metadata",
				description: "Content formats to return, comma-separated: markdown, text, html, raw_html, metadata, links, images, jsonld (default: markdown,metadata)",
				routing: {
					send: {
						type: "query",
						property: "formats",
					},
				},
			},
			{
				displayName: "Include Patterns",
				name: "includePatterns",
				type: "string",
				default: "",
				description: "Regular expressions for the URL paths to follow, comma-separated (e.g. `/docs/`)",
				routing: {
					send: {
						type: "query",
						property: "include_patterns",
					},
				},
			},
			{
				displayName: "Max Depth",
				name: "maxDepth",
				type: "number",
				default: 2,
				description: "How many links deep to go from the start page, 0-5 (default: 2)",
				routing: {
					send: {
						type: "query",
						property: "max_depth",
					},
				},
			},
			{
				displayName: "Max Pages",
				name: "maxPages",
				type: "number",
				default: 25,
				description: "Maximum number of pages to return, 1-25 (default: 25)",
				routing: {
					send: {
						type: "query",
						property: "max_pages",
					},
				},
			},
			{
				displayName: "Same Domain Only",
				name: "sameDomainOnly",
				type: "boolean",
				default: true,
				description: "Whether to set to false to also follow links to other domains (default: true)",
				routing: {
					send: {
						type: "query",
						property: "same_domain_only",
					},
				},
			},
		],
	},
];
