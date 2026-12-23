// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const quoraTopicFields: INodeProperties[] = [
	{
		displayName: "Topic",
		name: "topic",
		type: "string",
		default: "",
		description: "Topic name from the topic link (e.g. Machine-Learning), the topic link or the numeric topic ID",
		routing: {
			send: {
				type: "query",
				property: "topic",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["quora"],
				operation: ["topic"],
			},
		},
	},
];
