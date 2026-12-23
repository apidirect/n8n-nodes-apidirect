// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const quoraSpaceFields: INodeProperties[] = [
	{
		displayName: "Space",
		name: "space",
		type: "string",
		default: "",
		description: "Space name from the Space link (e.g. pythonprogramming), the Space link or the numeric Space ID",
		routing: {
			send: {
				type: "query",
				property: "space",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["quora"],
				operation: ["space"],
			},
		},
	},
];
