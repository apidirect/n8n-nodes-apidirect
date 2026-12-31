// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const zillowMarketFields: INodeProperties[] = [
	{
		displayName: "Location",
		name: "location",
		type: "string",
		default: "",
		description: "City, ZIP code, neighborhood or county (e.g. `Austin, TX`)",
		routing: {
			send: {
				type: "query",
				property: "location",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["zillow"],
				operation: ["market"],
			},
		},
	},
];
