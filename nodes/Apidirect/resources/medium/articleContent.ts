// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const mediumArticleContentFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Article URL or ID (e.g. https://medium.com/signal-v-noise/reconsider-41adf356857f or 41adf356857f)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["medium"],
				operation: ["articleContent"],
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
				resource: ["medium"],
				operation: ["articleContent"],
			},
		},
		options: [
			{
				displayName: "Format",
				name: "format",
				type: "options",
				options: [
					{
						name: "Html",
						value: "html",
					},
					{
						name: "Markdown",
						value: "markdown",
					},
					{
						name: "Text",
						value: "text",
					},
				],
				default: "markdown",
				description: "Format of the article body: markdown (default), html, text",
				routing: {
					send: {
						type: "query",
						property: "format",
					},
				},
			},
		],
	},
];
