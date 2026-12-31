// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const workdayCompanyJobsFields: INodeProperties[] = [
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Career site URL, tenant and site ID (e.g. `nvidia/NVIDIAExternalCareerSite`), or the tenant alone for the company's first career site (e.g. `nvidia`).",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["workday"],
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
				resource: ["workday"],
				operation: ["companyJobs"],
			},
		},
		options: [
			{
				displayName: "Category",
				name: "category",
				type: "string",
				default: "",
				description: "Job categories as the career site names them (e.g. `Software Engineering`). Separate several with `|`.",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "",
				description: "Countries as ISO codes, names or Workday country IDs, comma-separated (e.g. `US,CA`)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Hiring Company",
				name: "hiringCompany",
				type: "string",
				default: "",
				description: "Hiring companies as the career site names them (e.g. `Commonwealth Bank of Australia`). Separate several with `|`.",
				routing: {
					send: {
						type: "query",
						property: "hiring_company",
					},
				},
			},
			{
				displayName: "Job Type",
				name: "jobType",
				type: "string",
				default: "",
				description: "Job types as the career site names them (e.g. `Regular|Intern`). Separate several with `|`.",
				routing: {
					send: {
						type: "query",
						property: "job_type",
					},
				},
			},
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "",
				description: "Language of the results, as a locale code (e.g. `de-DE`)",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
			{
				displayName: "Location",
				name: "location",
				type: "string",
				default: "",
				description: "Locations as the career site names them, or part of a name (e.g. `Dublin`). Separate several with `|`.",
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
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Posted Within",
				name: "postedWithin",
				type: "string",
				default: "",
				description: "Posting ages as the career site names them (e.g. `1 Week`). Separate several with `|`.",
				routing: {
					send: {
						type: "query",
						property: "posted_within",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Search keywords (e.g. `engineer`)",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
			{
				displayName: "Region",
				name: "region",
				type: "string",
				default: "",
				description: "States or regions as the career site names them (e.g. `New South Wales`). Separate several with `|`.",
				routing: {
					send: {
						type: "query",
						property: "region",
					},
				},
			},
			{
				displayName: "Remote Type",
				name: "remoteType",
				type: "string",
				default: "",
				description: "Remote types as the career site names them (e.g. `Remote`), matched against `workplace_type` in the results. Separate several with `|`.",
				routing: {
					send: {
						type: "query",
						property: "remote_type",
					},
				},
			},
			{
				displayName: "Time Type",
				name: "timeType",
				type: "string",
				default: "",
				description: "Time types as the career site names them (e.g. `Full time`). Separate several with `|`.",
				routing: {
					send: {
						type: "query",
						property: "time_type",
					},
				},
			},
		],
	},
];
