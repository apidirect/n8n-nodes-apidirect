// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const ashbyJobFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Job page URL on jobs.ashbyhq.com (e.g. `https://jobs.ashbyhq.com/linear/12f8f208-0b9c-4569-bb3d-41c8a197029e`). Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		displayOptions: {
			show: {
				resource: ["ashby"],
				operation: ["job"],
			},
		},
	},
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Company slug, the name after jobs.ashbyhq.com/ (e.g. `linear`), used with `job_id`. Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		displayOptions: {
			show: {
				resource: ["ashby"],
				operation: ["job"],
			},
		},
	},
	{
		displayName: "Job ID",
		name: "jobId",
		type: "string",
		default: "",
		description: "Job ID (e.g. `12f8f208-0b9c-4569-bb3d-41c8a197029e`), used with `company`. Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "job_id",
			},
		},
		displayOptions: {
			show: {
				resource: ["ashby"],
				operation: ["job"],
			},
		},
	},
];
