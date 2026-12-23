// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseFundFields: INodeProperties[] = [
	{
		displayName: "Fund",
		name: "fund",
		type: "string",
		default: "",
		description: "Fund permalink (e.g. accolade-partners-raised-accolade-partners-growth-i--ce90548f), UUID or Crunchbase URL",
		routing: {
			send: {
				type: "query",
				property: "fund",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["fund"],
			},
		},
	},
];
