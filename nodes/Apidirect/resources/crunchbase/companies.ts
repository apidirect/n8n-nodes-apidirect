// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseCompaniesFields: INodeProperties[] = [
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
				operation: ["companies"],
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
				operation: ["companies"],
			},
		},
		options: [
			{
				displayName: "Acquired By",
				name: "acquiredBy",
				type: "string",
				default: "",
				description: "Acquiring company: name, permalink, UUID or Crunchbase URL",
				routing: {
					send: {
						type: "query",
						property: "acquired_by",
					},
				},
			},
			{
				displayName: "Category",
				name: "category",
				type: "string",
				default: "",
				description: "Industry name (e.g. FinTech), permalink or UUID",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
			{
				displayName: "Category Group",
				name: "categoryGroup",
				type: "string",
				default: "",
				description: "Industry group name (e.g. Health Care), permalink or UUID",
				routing: {
					send: {
						type: "query",
						property: "category_group",
					},
				},
			},
			{
				displayName: "Company Type",
				name: "companyType",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "For Profit",
						value: "for_profit",
					},
					{
						name: "Non Profit",
						value: "non_profit",
					},
				],
				default: "",
				description: "Company type: for_profit, non_profit",
				routing: {
					send: {
						type: "query",
						property: "company_type",
					},
				},
			},
			{
				displayName: "Description",
				name: "description",
				type: "string",
				default: "",
				description: "Words in the company description (e.g. drone)",
				routing: {
					send: {
						type: "query",
						property: "description",
					},
				},
			},
			{
				displayName: "Domain",
				name: "domain",
				type: "string",
				default: "",
				description: "Website domain (e.g. stripe.com)",
				routing: {
					send: {
						type: "query",
						property: "domain",
					},
				},
			},
			{
				displayName: "Employees",
				name: "employees",
				type: "string",
				default: "",
				description: "Headcount bands, comma-separated: 1-10, 11-50, 51-100, 101-250, 251-500, 501-1000, 1001-5000, 5001-10000, 10001+",
				routing: {
					send: {
						type: "query",
						property: "employees",
					},
				},
			},
			{
				displayName: "Founded After",
				name: "foundedAfter",
				type: "string",
				default: "",
				description: "Founded on or after this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "founded_after",
					},
				},
			},
			{
				displayName: "Founded Before",
				name: "foundedBefore",
				type: "string",
				default: "",
				description: "Founded on or before this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "founded_before",
					},
				},
			},
			{
				displayName: "Founder",
				name: "founder",
				type: "string",
				default: "",
				description: "Founder: name, permalink, UUID or Crunchbase URL",
				routing: {
					send: {
						type: "query",
						property: "founder",
					},
				},
			},
			{
				displayName: "Funding Stage",
				name: "fundingStage",
				type: "string",
				default: "",
				description: "Funding stages, comma-separated: seed, early_stage_venture, late_stage_venture, private_equity, ipo, m_and_a",
				routing: {
					send: {
						type: "query",
						property: "funding_stage",
					},
				},
			},
			{
				displayName: "Hub Tag",
				name: "hubTag",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Emerging Unicorn",
						value: "emerging_unicorn",
					},
					{
						name: "Exited Unicorn",
						value: "exited_unicorn",
					},
					{
						name: "Unicorn",
						value: "unicorn",
					},
				],
				default: "",
				description: "Hub tag: unicorn, exited_unicorn, emerging_unicorn",
				routing: {
					send: {
						type: "query",
						property: "hub_tag",
					},
				},
			},
			{
				displayName: "Investor",
				name: "investor",
				type: "string",
				default: "",
				description: "Investor that backed the company, a firm or a person: name, permalink, UUID or Crunchbase URL",
				routing: {
					send: {
						type: "query",
						property: "investor",
					},
				},
			},
			{
				displayName: "Ipo Status",
				name: "ipoStatus",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Delisted",
						value: "delisted",
					},
					{
						name: "Private",
						value: "private",
					},
					{
						name: "Public",
						value: "public",
					},
				],
				default: "",
				description: "IPO status: public, private, delisted",
				routing: {
					send: {
						type: "query",
						property: "ipo_status",
					},
				},
			},
			{
				displayName: "Last Funding After",
				name: "lastFundingAfter",
				type: "string",
				default: "",
				description: "Last funding round announced on or after this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "last_funding_after",
					},
				},
			},
			{
				displayName: "Last Funding Before",
				name: "lastFundingBefore",
				type: "string",
				default: "",
				description: "Last funding round announced on or before this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "last_funding_before",
					},
				},
			},
			{
				displayName: "Last Funding Type",
				name: "lastFundingType",
				type: "string",
				default: "",
				description: "Types of the last funding round, comma-separated: pre_seed, seed, angel, series_a, series_b, series_c, series_d, series_e, series_f, series_g, series_h, series_i, series_j, series_unknown, private_equity, debt_financing, convertible_note, grant, corporate_round, equity_crowdfunding, product_crowdfunding, secondary_market, post_ipo_equity, post_ipo_debt, post_ipo_secondary, non_equity_assistance, initial_coin_offering, undisclosed",
				routing: {
					send: {
						type: "query",
						property: "last_funding_type",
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
				displayName: "Max Funding Total",
				name: "maxFundingTotal",
				type: "number",
				default: 0,
				description: "Maximum total funding raised, in US dollars",
				routing: {
					send: {
						type: "query",
						property: "max_funding_total",
					},
				},
			},
			{
				displayName: "Min Acquisitions",
				name: "minAcquisitions",
				type: "number",
				default: 0,
				description: "Minimum number of acquisitions made",
				routing: {
					send: {
						type: "query",
						property: "min_acquisitions",
					},
				},
			},
			{
				displayName: "Min Articles",
				name: "minArticles",
				type: "number",
				default: 0,
				description: "Minimum number of news articles",
				routing: {
					send: {
						type: "query",
						property: "min_articles",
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
				displayName: "Min Funding Rounds",
				name: "minFundingRounds",
				type: "number",
				default: 0,
				description: "Minimum number of funding rounds raised",
				routing: {
					send: {
						type: "query",
						property: "min_funding_rounds",
					},
				},
			},
			{
				displayName: "Min Funding Total",
				name: "minFundingTotal",
				type: "number",
				default: 0,
				description: "Minimum total funding raised, in US dollars",
				routing: {
					send: {
						type: "query",
						property: "min_funding_total",
					},
				},
			},
			{
				displayName: "Min Growth Score",
				name: "minGrowthScore",
				type: "number",
				default: 0,
				description: "Minimum growth score",
				routing: {
					send: {
						type: "query",
						property: "min_growth_score",
					},
				},
			},
			{
				displayName: "Min Heat Score",
				name: "minHeatScore",
				type: "number",
				default: 0,
				description: "Minimum heat score",
				routing: {
					send: {
						type: "query",
						property: "min_heat_score",
					},
				},
			},
			{
				displayName: "Min Investors",
				name: "minInvestors",
				type: "number",
				default: 0,
				description: "Minimum number of investors",
				routing: {
					send: {
						type: "query",
						property: "min_investors",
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
				displayName: "Operating Status",
				name: "operatingStatus",
				type: "options",
				options: [
					{
						name: "Active",
						value: "active",
					},
					{
						name: "Closed",
						value: "closed",
					},
					{
						name: "Default",
						value: "",
					},
				],
				default: "",
				description: "Operating status: active, closed",
				routing: {
					send: {
						type: "query",
						property: "operating_status",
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
						name: "Employees",
						value: "employees",
					},
					{
						name: "Growth Score",
						value: "growth_score",
					},
					{
						name: "Heat Score",
						value: "heat_score",
					},
					{
						name: "Rank",
						value: "rank",
					},
				],
				default: "rank",
				description: "Sort order (rank puts the highest-ranked first): rank (default), growth_score, heat_score, employees",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Stock Exchange",
				name: "stockExchange",
				type: "string",
				default: "",
				description: "Stock exchange code in lower case (e.g. nasdaq, nse, hkg)",
				routing: {
					send: {
						type: "query",
						property: "stock_exchange",
					},
				},
			},
		],
	},
];
