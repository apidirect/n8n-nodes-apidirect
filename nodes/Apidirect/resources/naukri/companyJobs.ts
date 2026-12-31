// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const naukriCompanyJobsFields: INodeProperties[] = [
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Company ID, company page URL or company name (e.g. `13832`)",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["naukri"],
				operation: ["companyJobs"],
			},
		},
	},
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["naukri"],
				operation: ["companyJobs"],
			},
		},
		options: [
			{
				displayName: "Campus Jobs",
				name: "campusJobs",
				type: "boolean",
				default: false,
				description: "Whether to return only Naukri Campus jobs",
				routing: {
					send: {
						type: "query",
						property: "campus_jobs",
					},
				},
			},
			{
				displayName: "City ID",
				name: "cityId",
				type: "string",
				default: "",
				description: "City IDs from `facets.locations`, comma-separated (e.g. `97`)",
				routing: {
					send: {
						type: "query",
						property: "city_id",
					},
				},
			},
			{
				displayName: "Company Type",
				name: "companyType",
				type: "string",
				default: "",
				description: "Company type, comma-separated: foreign_mnc, corporate, indian_mnc, startup, govt_psu, mnc, others",
				routing: {
					send: {
						type: "query",
						property: "company_type",
					},
				},
			},
			{
				displayName: "Department ID",
				name: "departmentId",
				type: "string",
				default: "",
				description: "Department IDs from `facets.departments`, comma-separated (e.g. `5`)",
				routing: {
					send: {
						type: "query",
						property: "department_id",
					},
				},
			},
			{
				displayName: "Experience",
				name: "experience",
				type: "number",
				default: 0,
				description: "Years of experience a job's range must include, 0-30",
				routing: {
					send: {
						type: "query",
						property: "experience",
					},
				},
			},
			{
				displayName: "Industry ID",
				name: "industryId",
				type: "string",
				default: "",
				description: "Industry IDs from `facets.industries`, comma-separated (e.g. `109`)",
				routing: {
					send: {
						type: "query",
						property: "industry_id",
					},
				},
			},
			{
				displayName: "Internship Duration",
				name: "internshipDuration",
				type: "string",
				default: "",
				description: "Internship durations in months, comma-separated: 1, 2, 3, 4, 5, 6, flexible",
				routing: {
					send: {
						type: "query",
						property: "internship_duration",
					},
				},
			},
			{
				displayName: "Location",
				name: "location",
				type: "string",
				default: "",
				description: "City names, comma-separated, up to 5 (e.g. `Pune,Mumbai`)",
				routing: {
					send: {
						type: "query",
						property: "location",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 100 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Pg Course ID",
				name: "pgCourseId",
				type: "string",
				default: "",
				description: "Post-graduation course IDs from `facets.pg_courses`, comma-separated (e.g. `14`)",
				routing: {
					send: {
						type: "query",
						property: "pg_course_id",
					},
				},
			},
			{
				displayName: "Posted Ago",
				name: "postedAgo",
				type: "options",
				options: [
					{
						name: "15d",
						value: "15d",
					},
					{
						name: "1d",
						value: "1d",
					},
					{
						name: "30d",
						value: "30d",
					},
					{
						name: "3d",
						value: "3d",
					},
					{
						name: "7d",
						value: "7d",
					},
					{
						name: "Default",
						value: "",
					},
				],
				default: "",
				description: "How recently the job was posted: 1d, 3d, 7d, 15d, 30d",
				routing: {
					send: {
						type: "query",
						property: "posted_ago",
					},
				},
			},
			{
				displayName: "Posted By",
				name: "postedBy",
				type: "options",
				options: [
					{
						name: "Company",
						value: "company",
					},
					{
						name: "Consultant",
						value: "consultant",
					},
					{
						name: "Default",
						value: "",
					},
				],
				default: "",
				description: "Who posted the job: company, consultant",
				routing: {
					send: {
						type: "query",
						property: "posted_by",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Keyword to search for in the company's jobs, such as a skill or job title",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
			{
				displayName: "Role Category ID",
				name: "roleCategoryId",
				type: "string",
				default: "",
				description: "Role category IDs from `facets.role_categories`, comma-separated (e.g. `1028`)",
				routing: {
					send: {
						type: "query",
						property: "role_category_id",
					},
				},
			},
			{
				displayName: "Salary",
				name: "salary",
				type: "string",
				default: "",
				description: "Annual salary bands in INR lakhs, comma-separated: 0-3, 3-6, 6-10, 10-15, 15-25, 25-50, 50-75, 75-100, 1-5cr, over_5cr",
				routing: {
					send: {
						type: "query",
						property: "salary",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Newest",
						value: "newest",
					},
					{
						name: "Relevance",
						value: "relevance",
					},
				],
				default: "relevance",
				description: "Sort order: relevance (default), newest",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Stipend",
				name: "stipend",
				type: "string",
				default: "",
				description: "Monthly internship stipend bands in INR, comma-separated: unpaid, 0-10k, 10-20k, 20-30k, 30-40k, 40-50k, over_50k",
				routing: {
					send: {
						type: "query",
						property: "stipend",
					},
				},
			},
			{
				displayName: "Ug Course ID",
				name: "ugCourseId",
				type: "string",
				default: "",
				description: "Graduation course IDs from `facets.ug_courses`, comma-separated (e.g. `12`)",
				routing: {
					send: {
						type: "query",
						property: "ug_course_id",
					},
				},
			},
			{
				displayName: "Work Mode",
				name: "workMode",
				type: "string",
				default: "",
				description: "Work mode, comma-separated: office, hybrid, remote, temp_wfh",
				routing: {
					send: {
						type: "query",
						property: "work_mode",
					},
				},
			},
		],
	},
];
