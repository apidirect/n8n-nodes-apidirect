// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const indeedSalaryFields: INodeProperties[] = [
	{
		displayName: "Job Title",
		name: "jobTitle",
		type: "string",
		default: "",
		description: "Job title (e.g. software engineer)",
		routing: {
			send: {
				type: "query",
				property: "job_title",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["indeed"],
				operation: ["salary"],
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
				resource: ["indeed"],
				operation: ["salary"],
			},
		},
		options: [
			{
				displayName: "Location",
				name: "location",
				type: "string",
				default: "",
				description: "US city or state (e.g. San Jose, CA)",
				routing: {
					send: {
						type: "query",
						property: "location",
					},
				},
			},
		],
	},
];
