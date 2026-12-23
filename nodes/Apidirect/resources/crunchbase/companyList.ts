// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseCompanyListFields: INodeProperties[] = [
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Company permalink (e.g. airbnb), UUID, Crunchbase URL or name",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["companyList"],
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
				operation: ["companyList"],
			},
		},
		options: [
			{
				displayName: "List",
				name: "list",
				type: "options",
				options: [
					{
						name: "Acquisitions",
						value: "acquisitions",
					},
					{
						name: "Advisors",
						value: "advisors",
					},
					{
						name: "Apps",
						value: "apps",
					},
					{
						name: "Awards",
						value: "awards",
					},
					{
						name: "Diversity Investments",
						value: "diversity_investments",
					},
					{
						name: "Earnings News",
						value: "earnings_news",
					},
					{
						name: "Employees",
						value: "employees",
					},
					{
						name: "Events",
						value: "events",
					},
					{
						name: "Exits",
						value: "exits",
					},
					{
						name: "Funding Rounds",
						value: "funding_rounds",
					},
					{
						name: "Funds",
						value: "funds",
					},
					{
						name: "Intent Topics",
						value: "intent_topics",
					},
					{
						name: "Investments",
						value: "investments",
					},
					{
						name: "Investors",
						value: "investors",
					},
					{
						name: "Key Employee Changes",
						value: "key_employee_changes",
					},
					{
						name: "Layoffs",
						value: "layoffs",
					},
					{
						name: "Legal Proceedings",
						value: "legal_proceedings",
					},
					{
						name: "News",
						value: "news",
					},
					{
						name: "Offices",
						value: "offices",
					},
					{
						name: "Partnerships",
						value: "partnerships",
					},
					{
						name: "Product Launches",
						value: "product_launches",
					},
					{
						name: "Products Used",
						value: "products_used",
					},
					{
						name: "Profit Margin News",
						value: "profit_margin_news",
					},
					{
						name: "Revenue News",
						value: "revenue_news",
					},
					{
						name: "Similar",
						value: "similar",
					},
					{
						name: "Subsidiaries",
						value: "subsidiaries",
					},
					{
						name: "Technologies",
						value: "technologies",
					},
				],
				default: "funding_rounds",
				description: "Which list on the company profile to return: funding_rounds (default), investors, investments, diversity_investments, acquisitions, exits, funds, employees, advisors, subsidiaries, similar, news, events, key_employee_changes, layoffs, awards, offices, product_launches, partnerships, legal_proceedings, revenue_news, earnings_news, profit_margin_news, technologies, products_used, intent_topics, apps",
				routing: {
					send: {
						type: "query",
						property: "list",
					},
				},
			},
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
