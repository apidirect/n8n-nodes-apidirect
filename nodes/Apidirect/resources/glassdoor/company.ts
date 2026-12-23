// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const glassdoorCompanyFields: INodeProperties[] = [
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
				operation: ["company"],
			},
		},
	},
];
