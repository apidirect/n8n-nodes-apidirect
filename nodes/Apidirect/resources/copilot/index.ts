// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { copilotAnswerFields } from './answer';

export const copilotDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["copilot"],
			},
		},
		options: [
			{
				name: "Answer",
				value: "answer",
				action: "Get answer",
				description: "Send a prompt to Microsoft Copilot and get its answer as text, with citations and the web pages used as sources ($0.015 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/copilot/answer",
					},
				},
			},
		],
		default: "answer",
	},
	...copilotAnswerFields,
];
