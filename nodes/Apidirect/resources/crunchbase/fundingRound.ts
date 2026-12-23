// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseFundingRoundFields: INodeProperties[] = [
	{
		displayName: "Funding Round",
		name: "fundingRound",
		type: "string",
		default: "",
		description: "Funding round permalink (e.g. airbnb-series-a--d9d8b0aa), UUID or Crunchbase URL",
		routing: {
			send: {
				type: "query",
				property: "funding_round",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["fundingRound"],
			},
		},
	},
];
