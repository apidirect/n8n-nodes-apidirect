// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const workableJobFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Job page URL on apply.workable.com (e.g. `https://apply.workable.com/huggingface/j/DB4D7C0EC8/`). Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		displayOptions: {
			show: {
				resource: ["workable"],
				operation: ["job"],
			},
		},
	},
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Account subdomain, the name after apply.workable.com/ (e.g. `huggingface`), used with `job_id`. Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		displayOptions: {
			show: {
				resource: ["workable"],
				operation: ["job"],
			},
		},
	},
	{
		displayName: "Job ID",
		name: "jobId",
		type: "string",
		default: "",
		description: "Job ID (e.g. `DB4D7C0EC8`), used with `company`. Provide URL, or Company and Job ID.",
		routing: {
			send: {
				type: "query",
				property: "job_id",
			},
		},
		displayOptions: {
			show: {
				resource: ["workable"],
				operation: ["job"],
			},
		},
	},
];
