// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const leverCompanyJobsFields: INodeProperties[] = [
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Lever job board URL or company slug, the name after jobs.lever.co/ (e.g. `matchgroup`)",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["lever"],
				operation: ["companyJobs"],
			},
		},
	},
];
