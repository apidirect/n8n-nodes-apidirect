// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const geminiAnswerFields: INodeProperties[] = [
	{
		displayName: "Prompt",
		name: "prompt",
		type: "string",
		default: "",
		description: "Prompt to send to Gemini",
		routing: {
			send: {
				type: "query",
				property: "prompt",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["gemini"],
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
				resource: ["gemini"],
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
