// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { geminiAnswerFields } from './answer';

export const geminiDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["gemini"],
			},
		},
		options: [
			{
				name: "Answer",
				value: "answer",
				action: "Get answer",
				description: "Send a prompt to Google Gemini and get its answer as text, with the web pages used as sources ($0.015 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/gemini/answer",
					},
				},
			},
		],
		default: "answer",
	},
	...geminiAnswerFields,
];
