// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const yelpBusinessHighlightsFields: INodeProperties[] = [
	{
		displayName: "Business ID",
		name: "businessId",
		type: "string",
		default: "",
		description: "Yelp business ID (e.g. `mSMZJj2pFvttWLpcDmgrEA`)",
		routing: {
			send: {
				type: "query",
				property: "business_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["yelp"],
				operation: ["businessHighlights"],
			},
		},
	},
];
