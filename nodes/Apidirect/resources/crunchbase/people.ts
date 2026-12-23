// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbasePeopleFields: INodeProperties[] = [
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
				operation: ["people"],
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
				operation: ["people"],
			},
		},
		options: [
			{
				displayName: "Company",
				name: "company",
				type: "string",
				default: "",
				description: "Company where the person's main job is: name, permalink, UUID or Crunchbase URL",
				routing: {
					send: {
						type: "query",
						property: "company",
					},
				},
			},
			{
				displayName: "Gender",
				name: "gender",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Female",
						value: "female",
					},
					{
						name: "Male",
						value: "male",
					},
					{
						name: "Non Binary",
						value: "non_binary",
					},
					{
						name: "Not Provided",
						value: "not_provided",
					},
					{
						name: "Other",
						value: "other",
					},
				],
				default: "",
				description: "Gender: male, female, non_binary, other, not_provided",
				routing: {
					send: {
						type: "query",
						property: "gender",
					},
				},
			},
			{
				displayName: "Investor Type",
				name: "investorType",
				type: "string",
				default: "",
				description: "Investor types the person invests as, comma-separated: accelerator, angel, angel_group, co_working_space, corporate_venture_capital, entrepreneurship_program, family_investment_office, fund_of_funds, government_office, hedge_fund, incubator, investment_bank, investment_partner, micro_vc, pension_funds, private_equity_firm, secondary_purchaser, startup_competition, syndicate, university_program, venture_capital, venture_debt, individual",
				routing: {
					send: {
						type: "query",
						property: "investor_type",
					},
				},
			},
			{
				displayName: "Job Title",
				name: "jobTitle",
				type: "string",
				default: "",
				description: "Words in the person's main job title (e.g. CEO)",
				routing: {
					send: {
						type: "query",
						property: "job_title",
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
