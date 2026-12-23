// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const quoraQuestionFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Question link (e.g. https://www.quora.com/What-is-it-like-to-work-at-SpaceX), slug or numeric question ID",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["quora"],
				operation: ["question"],
			},
		},
	},
];
