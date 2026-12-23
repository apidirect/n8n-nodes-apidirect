// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { glassdoorCompanyFields } from './company';
import { glassdoorCompanyInterviewsFields } from './companyInterviews';
import { glassdoorCompanyJobsFields } from './companyJobs';
import { glassdoorCompanyReviewsFields } from './companyReviews';
import { glassdoorCompanySalariesFields } from './companySalaries';
import { glassdoorCompaniesFields } from './companies';

export const glassdoorDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["glassdoor"],
			},
		},
		options: [
			{
				name: "Company Details",
				value: "company",
				action: "Get company details",
				description: "Get a Glassdoor company's profile by company ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/glassdoor/company",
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
				name: "Company Interviews",
				value: "companyInterviews",
				action: "Get company interviews",
				description: "Get interview reports for a Glassdoor company by company ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/glassdoor/company/interviews",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "interviews",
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
				description: "Get the open jobs at a Glassdoor company by company ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/glassdoor/company/jobs",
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
				description: "Get employee reviews of a Glassdoor company by company ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/glassdoor/company/reviews",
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
				description: "Get salaries at a Glassdoor company by company ID, one row per job title ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/glassdoor/company/salaries",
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
				description: "Search Glassdoor companies by name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/glassdoor/companies",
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
		],
		default: "company",
	},
	...glassdoorCompanyFields,
	...glassdoorCompanyInterviewsFields,
	...glassdoorCompanyJobsFields,
	...glassdoorCompanyReviewsFields,
	...glassdoorCompanySalariesFields,
	...glassdoorCompaniesFields,
];
