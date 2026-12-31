// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { ashbyCompanyJobsFields } from './companyJobs';
import { ashbyJobFields } from './job';

export const ashbyDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["ashby"],
			},
		},
		options: [
			{
				name: "Company Jobs",
				value: "companyJobs",
				action: "Get company jobs",
				description: "Get a company's open jobs on Ashby by company slug or job board URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/ashby/company/jobs",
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
				description: "Get an Ashby job by its URL, or by company slug and job ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/ashby/job",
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
	...ashbyCompanyJobsFields,
	...ashbyJobFields,
];
