// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const chatgptAnswerFields: INodeProperties[] = [
	{
		displayName: "Prompt",
		name: "prompt",
		type: "string",
		default: "",
		description: "Prompt to send to ChatGPT",
		routing: {
			send: {
				type: "query",
				property: "prompt",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["chatgpt"],
				operation: ["answer"],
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
				resource: ["chatgpt"],
				operation: ["answer"],
			},
		},
		options: [
			{
				displayName: "Markdown",
				name: "markdown",
				type: "boolean",
				default: true,
				description: "Whether to set to false for an answer without Markdown formatting (default: true)",
				routing: {
					send: {
						type: "query",
						property: "markdown",
					},
				},
			},
			{
				displayName: "Mode",
				name: "mode",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Search",
						value: "search",
					},
					{
						name: "Study",
						value: "study",
					},
				],
				default: "",
				description: "ChatGPT mode to use instead of a plain answer: `search` to search the web or `study` for study mode",
				routing: {
					send: {
						type: "query",
						property: "mode",
					},
				},
			},
			{
				displayName: "Web Search",
				name: "webSearch",
				type: "boolean",
				default: false,
				description: "Whether to have ChatGPT search the web for the answer",
				routing: {
					send: {
						type: "query",
						property: "web_search",
					},
				},
			},
		],
	},
];
