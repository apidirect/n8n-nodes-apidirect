// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { naukriAutocompleteFields } from './autocomplete';
import { naukriCompanyFields } from './company';
import { naukriCompanyJobsFields } from './companyJobs';
import { naukriJobFields } from './job';
import { naukriJobsFields } from './jobs';
import { naukriFiltersFields } from './filters';
import { naukriJobSimilarFields } from './jobSimilar';

export const naukriDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["naukri"],
			},
		},
		options: [
			{
				name: "Autocomplete",
				value: "autocomplete",
				action: "Get autocomplete",
				description: "Get Naukri's suggestions for a partly typed location, skill, designation or company ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/naukri/autocomplete",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "suggestions",
								},
							},
						],
					},
				},
			},
			{
				name: "Company Details",
				value: "company",
				action: "Get company details",
				description: "Get a company's Naukri profile by company ID, company page URL or name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/naukri/company",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "company",
								},
							},
						],
					},
				},
			},
			{
				name: "Company Jobs",
				value: "companyJobs",
				action: "Get company jobs",
				description: "Get a company's open jobs on Naukri by company ID, company page URL or name ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/naukri/company/jobs",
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
				description: "Get a Naukri job by URL or job ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/naukri/job",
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
				description: "Search Naukri jobs by keyword, city or Naukri search URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/naukri/jobs",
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
				name: "Search Filters",
				value: "filters",
				action: "Search filters",
				description: "Get the fixed filter values of Naukri's job search ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/naukri/filters",
					},
				},
			},
			{
				name: "Similar Jobs",
				value: "jobSimilar",
				action: "Get similar jobs",
				description: "Get the jobs Naukri shows as similar to a job, by job URL or job ID, plus a second list of recommended jobs ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/naukri/job/similar",
					},
				},
			},
		],
		default: "autocomplete",
	},
	...naukriAutocompleteFields,
	...naukriCompanyFields,
	...naukriCompanyJobsFields,
	...naukriJobFields,
	...naukriJobsFields,
	...naukriFiltersFields,
	...naukriJobSimilarFields,
];
