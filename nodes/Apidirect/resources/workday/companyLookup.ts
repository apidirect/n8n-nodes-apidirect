// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const workdayCompanyLookupFields: INodeProperties[] = [
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Company name, domain, Workday tenant, Workday link or careers page URL (e.g. `Capital One`, `salesforce.com`)",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["workday"],
				operation: ["companyLookup"],
			},
		},
	},
];
