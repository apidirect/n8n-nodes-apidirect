// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbasePersonFields: INodeProperties[] = [
	{
		displayName: "Person",
		name: "person",
		type: "string",
		default: "",
		description: "Person permalink (e.g. brian-chesky), UUID, Crunchbase URL or name",
		routing: {
			send: {
				type: "query",
				property: "person",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["person"],
			},
		},
	},
];
