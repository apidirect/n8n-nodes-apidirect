// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const workdayJobFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Workday job URL, job ID or requisition ID (e.g. `JR2028215`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["workday"],
				operation: ["job"],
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
				operation: ["job"],
			},
		},
		options: [
			{
				displayName: "Company",
				name: "company",
				type: "string",
				default: "",
				description: "Career site the job is on: career site URL, tenant and site ID (e.g. `nvidia/NVIDIAExternalCareerSite`), or the tenant alone for the company's first career site (e.g. `nvidia`). Required when `URL` is an ID.",
				routing: {
					send: {
						type: "query",
						property: "company",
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
		],
	},
];
