// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const websiteTldFields: INodeProperties[] = [
	{
		displayName: "Tld",
		name: "tld",
		type: "string",
		default: "",
		description: "Top-level domain (e.g. `com`, `io` or `uk`)",
		routing: {
			send: {
				type: "query",
				property: "tld",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["website"],
				operation: ["tld"],
			},
		},
	},
];
