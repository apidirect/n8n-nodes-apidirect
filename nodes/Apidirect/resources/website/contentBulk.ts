// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const websiteContentBulkFields: INodeProperties[] = [
	{
		displayName: "Urls",
		name: "urls",
		type: "string",
		default: "",
		description: "1 to 10 page URLs, comma-separated",
		routing: {
			send: {
				type: "query",
				property: "urls",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["website"],
				operation: ["contentBulk"],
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
				operation: ["contentBulk"],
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
		],
	},
];
