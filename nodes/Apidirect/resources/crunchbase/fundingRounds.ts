// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseFundingRoundsFields: INodeProperties[] = [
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
				operation: ["fundingRounds"],
			},
		},
		options: [
			{
				displayName: "Announced After",
				name: "announcedAfter",
				type: "string",
				default: "",
				description: "Announced on or after this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "announced_after",
					},
				},
			},
			{
				displayName: "Announced Before",
				name: "announcedBefore",
				type: "string",
				default: "",
				description: "Announced on or before this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "announced_before",
					},
				},
			},
			{
				displayName: "Company",
				name: "company",
				type: "string",
				default: "",
				description: "Company that raised the round: name, permalink, UUID or Crunchbase URL",
				routing: {
					send: {
						type: "query",
						property: "company",
					},
				},
			},
			{
				displayName: "Company Category",
				name: "companyCategory",
				type: "string",
				default: "",
				description: "Industry of the funded company: name, permalink or UUID",
				routing: {
					send: {
						type: "query",
						property: "company_category",
					},
				},
			},
			{
				displayName: "Company Location",
				name: "companyLocation",
				type: "string",
				default: "",
				description: "Where the funded company is: place name, location permalink or UUID",
				routing: {
					send: {
						type: "query",
						property: "company_location",
					},
				},
			},
			{
				displayName: "Funding Type",
				name: "fundingType",
				type: "string",
				default: "",
				description: "Round types, comma-separated: pre_seed, seed, angel, series_a, series_b, series_c, series_d, series_e, series_f, series_g, series_h, series_i, series_j, series_unknown, private_equity, debt_financing, convertible_note, grant, corporate_round, equity_crowdfunding, product_crowdfunding, secondary_market, post_ipo_equity, post_ipo_debt, post_ipo_secondary, non_equity_assistance, initial_coin_offering, undisclosed",
				routing: {
					send: {
						type: "query",
						property: "funding_type",
					},
				},
			},
			{
				displayName: "Investor",
				name: "investor",
				type: "string",
				default: "",
				description: "Investor that took part in the round, a firm or a person: name, permalink, UUID or Crunchbase URL",
				routing: {
					send: {
						type: "query",
						property: "investor",
					},
				},
			},
			{
				displayName: "Lead Investor",
				name: "leadInvestor",
				type: "string",
				default: "",
				description: "Investor that led the round: name, permalink, UUID or Crunchbase URL",
				routing: {
					send: {
						type: "query",
						property: "lead_investor",
					},
				},
			},
			{
				displayName: "Max Money Raised",
				name: "maxMoneyRaised",
				type: "number",
				default: 0,
				description: "Maximum amount raised, in US dollars",
				routing: {
					send: {
						type: "query",
						property: "max_money_raised",
					},
				},
			},
			{
				displayName: "Min Money Raised",
				name: "minMoneyRaised",
				type: "number",
				default: 0,
				description: "Minimum amount raised, in US dollars",
				routing: {
					send: {
						type: "query",
						property: "min_money_raised",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 15 results. Each page fetched is billed as one request.",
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
