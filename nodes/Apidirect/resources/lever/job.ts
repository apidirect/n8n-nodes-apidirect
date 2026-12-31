// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const leverJobFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Job page URL on jobs.lever.co (e.g. `https://jobs.lever.co/matchgroup/cb977666-1e41-4098-ad9c-6ab387e56a7a`). Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		displayOptions: {
			show: {
				resource: ["lever"],
				operation: ["job"],
			},
		},
	},
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Company slug, the name after jobs.lever.co/ (e.g. `matchgroup`), used with `job_id`. Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		displayOptions: {
			show: {
				resource: ["lever"],
				operation: ["job"],
			},
		},
	},
	{
		displayName: "Job ID",
		name: "jobId",
		type: "string",
		default: "",
		description: "Job ID (e.g. `cb977666-1e41-4098-ad9c-6ab387e56a7a`), used with `company`. Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "job_id",
			},
		},
		displayOptions: {
			show: {
				resource: ["lever"],
				operation: ["job"],
			},
		},
	},
];
