// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { greenhouseCompanyJobsFields } from './companyJobs';
import { greenhouseJobFields } from './job';

export const greenhouseDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["greenhouse"],
			},
		},
		options: [
			{
				name: "Company Jobs",
				value: "companyJobs",
				action: "Get company jobs",
				description: "Get a company's open jobs on Greenhouse by board token or job board URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/greenhouse/company/jobs",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "jobs",
								},
							},
						],
					},
				},
			},
			{
				name: "Job Details",
				value: "job",
				action: "Get job details",
				description: "Get a Greenhouse job by its URL, or by board token and job ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/greenhouse/job",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "job",
								},
							},
						],
					},
				},
			},
		],
		default: "companyJobs",
	},
	...greenhouseCompanyJobsFields,
	...greenhouseJobFields,
];
