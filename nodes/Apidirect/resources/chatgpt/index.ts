// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { chatgptAnswerFields } from './answer';

export const chatgptDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["chatgpt"],
			},
		},
		options: [
			{
				name: "Answer",
				value: "answer",
				action: "Get answer",
				description: "Send a prompt to ChatGPT and get its answer as text, with citations and the web pages used as sources ($0.015 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/chatgpt/answer",
					},
				},
			},
		],
		default: "answer",
	},
	...chatgptAnswerFields,
];
