// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const copilotAnswerFields: INodeProperties[] = [
	{
		displayName: "Prompt",
		name: "prompt",
		type: "string",
		default: "",
		description: "Prompt to send to Copilot",
		routing: {
			send: {
				type: "query",
				property: "prompt",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["copilot"],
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
				resource: ["copilot"],
				operation: ["answer"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "Country to answer for, as a 2-letter code (default: us)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Markdown",
				name: "markdown",
				type: "boolean",
				default: false,
				description: "Whether to format the answer as Markdown",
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
						name: "Chat",
						value: "chat",
					},
					{
						name: "Reasoning",
						value: "reasoning",
					},
					{
						name: "Smart",
						value: "smart",
					},
				],
				default: "chat",
				description: "Copilot mode to use: chat (default), reasoning, smart",
				routing: {
					send: {
						type: "query",
						property: "mode",
					},
				},
			},
			{
				displayName: "Session Token",
				name: "sessionToken",
				type: "string",
				typeOptions: {
					password: true,
				},
				default: "",
				description: "Token from a previous response, to continue that conversation",
				routing: {
					send: {
						type: "query",
						property: "session_token",
					},
				},
			},
		],
	},
];
