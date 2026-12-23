// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const glassdoorCompanySalariesFields: INodeProperties[] = [
	{
		displayName: "Company ID",
		name: "companyId",
		type: "number",
		default: 0,
		description: "Numeric Glassdoor company ID (e.g. 9079), as returned by Company Search",
		routing: {
			send: {
				type: "query",
				property: "company_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["glassdoor"],
				operation: ["companySalaries"],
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
				resource: ["glassdoor"],
				operation: ["companySalaries"],
			},
		},
		options: [
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-10 (default: 1). Each page returns up to 10 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Pay Period",
				name: "payPeriod",
				type: "options",
				options: [
					{
						name: "Annual",
						value: "annual",
					},
					{
						name: "Hourly",
						value: "hourly",
					},
				],
				default: "annual",
				description: "Pay period of the figures: annual (default), hourly",
				routing: {
					send: {
						type: "query",
						property: "pay_period",
					},
				},
			},
		],
	},
];
