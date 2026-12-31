// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const ashbyCompanyJobsFields: INodeProperties[] = [
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Ashby job board URL or company slug, the name after jobs.ashbyhq.com/ (e.g. `linear`)",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["ashby"],
				operation: ["companyJobs"],
			},
		},
	},
];
