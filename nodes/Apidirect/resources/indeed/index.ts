// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { indeedCompanyFields } from './company';
import { indeedCompanyReviewsFields } from './companyReviews';
import { indeedCompanySalariesFields } from './companySalaries';
import { indeedCompaniesFields } from './companies';
import { indeedJobFields } from './job';
import { indeedJobsFields } from './jobs';
import { indeedSalaryFields } from './salary';

export const indeedDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["indeed"],
			},
		},
		options: [
			{
				name: "Company Details",
				value: "company",
				action: "Get company details",
				description: "Get an Indeed company profile by name or slug ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/indeed/company",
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
				name: "Company Reviews",
				value: "companyReviews",
				action: "Get company reviews",
				description: "Get employee reviews of a company on Indeed by name or slug ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/indeed/company/reviews",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "reviews",
								},
							},
						],
					},
				},
			},
			{
				name: "Company Salaries",
				value: "companySalaries",
				action: "Get company salaries",
				description: "Get a company's average pay by job title on Indeed, by company name or slug ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/indeed/company/salaries",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "salaries",
								},
							},
						],
					},
				},
			},
			{
				name: "Company Search",
				value: "companies",
				action: "Get company search",
				description: "Search Indeed companies by name or keyword, in a location if given ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/indeed/companies",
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
				name: "Job Details",
				value: "job",
				action: "Get job details",
				description: "Get a single Indeed job by its URL or job key ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/indeed/job",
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
				description: "Search Indeed job postings by keyword and location ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/indeed/jobs",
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
				name: "Salary Estimate",
				value: "salary",
				action: "Get salary estimate",
				description: "Get the estimated salary for a job title, nationally or in a US city or state ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/indeed/salary",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "top_paying_companies",
								},
							},
						],
					},
				},
			},
		],
		default: "company",
	},
	...indeedCompanyFields,
	...indeedCompanyReviewsFields,
	...indeedCompanySalariesFields,
	...indeedCompaniesFields,
	...indeedJobFields,
	...indeedJobsFields,
	...indeedSalaryFields,
];
