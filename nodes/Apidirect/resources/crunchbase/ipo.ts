// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseIpoFields: INodeProperties[] = [
	{
		displayName: "Ipo",
		name: "ipo",
		type: "string",
		default: "",
		description: "IPO permalink, UUID or Crunchbase URL",
		routing: {
			send: {
				type: "query",
				property: "ipo",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["ipo"],
			},
		},
	},
];
