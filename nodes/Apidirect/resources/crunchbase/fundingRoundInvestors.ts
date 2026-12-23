// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseFundingRoundInvestorsFields: INodeProperties[] = [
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
				operation: ["fundingRoundInvestors"],
			},
		},
	},
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["fundingRoundInvestors"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 10 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
		],
	},
];
