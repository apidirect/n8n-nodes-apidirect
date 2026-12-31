// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { workdayCompanyLookupFields } from './companyLookup';
import { workdayCompanyFields } from './company';
import { workdayCompaniesFields } from './companies';
import { workdayCompanyFiltersFields } from './companyFilters';
import { workdayCompanyJobsFields } from './companyJobs';
import { workdayCountriesFields } from './countries';
import { workdayJobFields } from './job';
import { workdayJobSimilarFields } from './jobSimilar';

export const workdayDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["workday"],
			},
		},
		options: [
			{
				name: "Career Site Lookup",
				value: "companyLookup",
				action: "Get career site lookup",
				description: "Find a company's Workday career sites from its name, domain, Workday tenant, Workday link or careers page URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/workday/company/lookup",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "companies",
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
				description: "Get a company's Workday career sites with the number of open jobs on each, the categories, locations, countries and job types with the most jobs, and the filters each site offers ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/workday/company",
					},
				},
			},
			{
				name: "Company Directory",
				value: "companies",
				action: "Get company directory",
				description: "List companies that have Workday career sites, or search them by name or tenant ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/workday/companies",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "companies",
								},
							},
						],
					},
				},
			},
			{
				name: "Company Job Filters",
				value: "companyFilters",
				action: "Get company job filters",
				description: "Get the filters a company's Workday career site offers, with every value and the number of jobs that have it ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/workday/company/filters",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "facets",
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
				description: "Get the open jobs on a company's Workday career site ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/workday/company/jobs",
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
				name: "Countries",
				value: "countries",
				action: "Get countries",
				description: "Get the countries Workday career sites filter jobs by, with each country's name, ISO code and Workday country ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/workday/countries",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "countries",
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
				description: "Get a Workday job posting by URL, job ID or requisition ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/workday/job",
					},
				},
			},
			{
				name: "Similar Jobs",
				value: "jobSimilar",
				action: "Get similar jobs",
				description: "Get the jobs a Workday career site recommends next to a job posting, by job URL, job ID or requisition ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/workday/job/similar",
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
		default: "companyLookup",
	},
	...workdayCompanyLookupFields,
	...workdayCompanyFields,
	...workdayCompaniesFields,
	...workdayCompanyFiltersFields,
	...workdayCompanyJobsFields,
	...workdayCountriesFields,
	...workdayJobFields,
	...workdayJobSimilarFields,
];
