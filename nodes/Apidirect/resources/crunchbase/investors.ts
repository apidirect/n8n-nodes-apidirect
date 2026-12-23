// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseInvestorsFields: INodeProperties[] = [
	{
		displayName: "Name",
		name: "name",
		type: "string",
		default: "",
		description: "Text to match in the name. Provide exactly one of: Name.",
		routing: {
			send: {
				type: "query",
				property: "name",
			},
		},
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["investors"],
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
				operation: ["investors"],
			},
		},
		options: [
			{
				displayName: "Investor Stage",
				name: "investorStage",
				type: "string",
				default: "",
				description: "Stages the investor backs, comma-separated: seed, early_stage_venture, late_stage_venture, private_equity, debt, convertible_note, grant, crowdfunding, secondary_market, initial_coin_offering, post_ipo, non_equity_assistance",
				routing: {
					send: {
						type: "query",
						property: "investor_stage",
					},
				},
			},
			{
				displayName: "Investor Type",
				name: "investorType",
				type: "string",
				default: "",
				description: "Investor types, comma-separated: accelerator, angel, angel_group, co_working_space, corporate_venture_capital, entrepreneurship_program, family_investment_office, fund_of_funds, government_office, hedge_fund, incubator, investment_bank, investment_partner, micro_vc, pension_funds, private_equity_firm, secondary_purchaser, startup_competition, syndicate, university_program, venture_capital, venture_debt, individual",
				routing: {
					send: {
						type: "query",
						property: "investor_type",
					},
				},
			},
			{
				displayName: "Location",
				name: "location",
				type: "string",
				default: "",
				description: "Place name (e.g. San Francisco, Germany or Berlin, Germany), location permalink or UUID",
				routing: {
					send: {
						type: "query",
						property: "location",
					},
				},
			},
			{
				displayName: "Min Exits",
				name: "minExits",
				type: "number",
				default: 0,
				description: "Minimum number of portfolio exits",
				routing: {
					send: {
						type: "query",
						property: "min_exits",
					},
				},
			},
			{
				displayName: "Min Investments",
				name: "minInvestments",
				type: "number",
				default: 0,
				description: "Minimum number of investments made",
				routing: {
					send: {
						type: "query",
						property: "min_investments",
					},
				},
			},
			{
				displayName: "Name Match",
				name: "nameMatch",
				type: "options",
				options: [
					{
						name: "Contains",
						value: "contains",
					},
					{
						name: "Starts",
						value: "starts",
					},
				],
				default: "contains",
				description: "Whether name matches a whole word anywhere in the name, or the start of the name: contains (default), starts",
				routing: {
					send: {
						type: "query",
						property: "name_match",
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
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Investments",
						value: "investments",
					},
					{
						name: "Rank",
						value: "rank",
					},
				],
				default: "rank",
				description: "Sort order (rank puts the highest-ranked first): rank (default), investments",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
		],
	},
];
