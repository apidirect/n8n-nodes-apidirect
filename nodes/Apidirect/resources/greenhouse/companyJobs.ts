// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const greenhouseCompanyJobsFields: INodeProperties[] = [
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Greenhouse job board URL or board token, the name after greenhouse.io/ (e.g. `wikimedia`)",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["greenhouse"],
				operation: ["companyJobs"],
			},
		},
	},
];
