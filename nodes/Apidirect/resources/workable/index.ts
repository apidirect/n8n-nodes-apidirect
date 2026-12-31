// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { workableCompanyJobsFields } from './companyJobs';
import { workableJobFields } from './job';
import { workableJobsFields } from './jobs';

export const workableDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["workable"],
			},
		},
		options: [
			{
				name: "Company Jobs",
				value: "companyJobs",
				action: "Get company jobs",
				description: "Get a company's open jobs on Workable by account subdomain or job board URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/workable/company/jobs",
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
				description: "Get a Workable job by its URL, or by account subdomain and job ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/workable/job",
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
			{
				name: "Job Search",
				value: "jobs",
				action: "Get job search",
				description: "Search Workable jobs across companies by keyword ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/workable/jobs",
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
		],
		default: "companyJobs",
	},
	...workableCompanyJobsFields,
	...workableJobFields,
	...workableJobsFields,
];
