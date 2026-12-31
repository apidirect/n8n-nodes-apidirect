// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const websiteContentFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Page URL (e.g. `https://example.com/pricing`)",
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
				operation: ["content"],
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
				operation: ["content"],
			},
		},
		options: [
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
				displayName: "Render",
				name: "render",
				type: "options",
				options: [
					{
						name: "Auto",
						value: "auto",
					},
					{
						name: "Force",
						value: "force",
					},
					{
						name: "Never",
						value: "never",
					},
				],
				default: "auto",
				description: "When to render the page in a browser: auto (default), never, force",
				routing: {
					send: {
						type: "query",
						property: "render",
					},
				},
			},
		],
	},
];
