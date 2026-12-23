// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const indeedCompanySalariesFields: INodeProperties[] = [
	{
		displayName: "Company",
		name: "company",
		type: "string",
		default: "",
		description: "Company name or Indeed company slug (e.g. Microsoft)",
		routing: {
			send: {
				type: "query",
				property: "company",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["indeed"],
				operation: ["companySalaries"],
			},
		},
	},
];
