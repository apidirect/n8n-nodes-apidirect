// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { upworkJobFields } from './job';
import { upworkJobsFields } from './jobs';
import { upworkFiltersFields } from './filters';

export const upworkDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["upwork"],
			},
		},
		options: [
			{
				name: "Job Details",
				value: "job",
				action: "Get job details",
				description: "Get an Upwork job by URL or job ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/upwork/job",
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
				description: "Search Upwork jobs by keyword ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/upwork/jobs",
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
				description: "Get the filter values that Upwork Job Search accepts ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/upwork/filters",
					},
				},
			},
		],
		default: "job",
	},
	...upworkJobFields,
	...upworkJobsFields,
	...upworkFiltersFields,
];
