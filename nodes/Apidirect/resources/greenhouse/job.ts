// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const greenhouseJobFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Job page URL on greenhouse.io (e.g. `https://job-boards.greenhouse.io/wikimedia/jobs/8506527`), or on the company's own site together with `company`. Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		displayOptions: {
			show: {
				resource: ["greenhouse"],
				operation: ["job"],
			},
		},
	},
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Board token, the name after greenhouse.io/ (e.g. `wikimedia`), used with `job_id` or with a job link on the company's own site. Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		displayOptions: {
			show: {
				resource: ["greenhouse"],
				operation: ["job"],
			},
		},
	},
	{
		displayName: "Job ID",
		name: "jobId",
		type: "string",
		default: "",
		description: "Job ID (e.g. `8506527`), used with `company`. Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "job_id",
			},
		},
		displayOptions: {
			show: {
				resource: ["greenhouse"],
				operation: ["job"],
			},
		},
	},
];
