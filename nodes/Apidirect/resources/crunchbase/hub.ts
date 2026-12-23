// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseHubFields: INodeProperties[] = [
	{
		displayName: "Hub",
		name: "hub",
		type: "string",
		default: "",
		description: "Hub permalink (e.g. travel-companies), UUID, Crunchbase URL or name",
		routing: {
			send: {
				type: "query",
				property: "hub",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["hub"],
			},
		},
	},
];
