// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { leverCompanyJobsFields } from './companyJobs';
import { leverJobFields } from './job';

export const leverDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["lever"],
			},
		},
		options: [
			{
				name: "Company Jobs",
				value: "companyJobs",
				action: "Get company jobs",
				description: "Get a company's open jobs on Lever by company slug or job board URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/lever/company/jobs",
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
				description: "Get a Lever job by its URL, or by company slug and job ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/lever/job",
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
	...leverCompanyJobsFields,
	...leverJobFields,
];
