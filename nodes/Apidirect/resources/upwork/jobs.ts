// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const upworkJobsFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["upwork"],
				operation: ["jobs"],
			},
		},
		options: [
			{
				displayName: "Category",
				name: "category",
				type: "string",
				default: "",
				description: "Category name or ID from `/v1/upwork/filters` (e.g. `531770282584862721`)",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
			{
				displayName: "Client Hires",
				name: "clientHires",
				type: "options",
				options: [
					{
						name: "0",
						value: "0",
					},
					{
						name: "1 9",
						value: "1-9",
					},
					{
						name: "10 Or More",
						value: "10_or_more",
					},
					{
						name: "Default",
						value: "",
					},
				],
				default: "",
				description: "Number of freelancers the client has hired: 0, 1-9, 10_or_more",
				routing: {
					send: {
						type: "query",
						property: "client_hires",
					},
				},
			},
			{
				displayName: "Client Location",
				name: "clientLocation",
				type: "string",
				default: "",
				description: "Client's country, region or subregion, as named in `/v1/upwork/filters` (e.g. `Germany`)",
				routing: {
					send: {
						type: "query",
						property: "client_location",
					},
				},
			},
			{
				displayName: "Client Timezone",
				name: "clientTimezone",
				type: "string",
				default: "",
				description: "Client's timezone, as an IANA name from `/v1/upwork/filters` (e.g. `America/Los_Angeles`)",
				routing: {
					send: {
						type: "query",
						property: "client_timezone",
					},
				},
			},
			{
				displayName: "Duration",
				name: "duration",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Month",
						value: "month",
					},
					{
						name: "Ongoing",
						value: "ongoing",
					},
					{
						name: "Semester",
						value: "semester",
					},
					{
						name: "Week",
						value: "week",
					},
				],
				default: "",
				description: "Project length of hourly jobs: `week` (under 1 month), `month` (1 to 3 months), `semester` (3 to 6 months) or `ongoing` (over 6 months)",
				routing: {
					send: {
						type: "query",
						property: "duration",
					},
				},
			},
			{
				displayName: "Experience Level",
				name: "experienceLevel",
				type: "string",
				default: "",
				description: "Experience level the client asks for, comma-separated: entry, intermediate, expert",
				routing: {
					send: {
						type: "query",
						property: "experience_level",
					},
				},
			},
			{
				displayName: "Job Type",
				name: "jobType",
				type: "string",
				default: "",
				description: "Contract type, comma-separated: hourly, fixed",
				routing: {
					send: {
						type: "query",
						property: "job_type",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 50 results. `sort_by=relevance` returns 1 page. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Posted Ago",
				name: "postedAgo",
				type: "options",
				options: [
					{
						name: "14d",
						value: "14d",
					},
					{
						name: "1h",
						value: "1h",
					},
					{
						name: "24h",
						value: "24h",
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
				description: "How recently the job was posted: 1h, 24h, 3d, 7d, 14d, 30d",
				routing: {
					send: {
						type: "query",
						property: "posted_ago",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Search keyword",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
			{
				displayName: "Skill ID",
				name: "skillId",
				type: "string",
				default: "",
				description: "Upwork skill IDs from `skill_details[].skill_id`, comma-separated (e.g. `996364628025274386`)",
				routing: {
					send: {
						type: "query",
						property: "skill_id",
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
				displayName: "Subcategory",
				name: "subcategory",
				type: "string",
				default: "",
				description: "Subcategory name or ID from `/v1/upwork/filters` (e.g. `531770282601639943`)",
				routing: {
					send: {
						type: "query",
						property: "subcategory",
					},
				},
			},
			{
				displayName: "Workload",
				name: "workload",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Full Time",
						value: "full_time",
					},
					{
						name: "Part Time",
						value: "part_time",
					},
				],
				default: "",
				description: "Weekly workload of hourly jobs: `part_time` (less than 30 hours) or `full_time` (more than 30 hours)",
				routing: {
					send: {
						type: "query",
						property: "workload",
					},
				},
			},
		],
	},
];
