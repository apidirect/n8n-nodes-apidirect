// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const producthuntUserFields: INodeProperties[] = [
	{
		displayName: "Username",
		name: "username",
		type: "string",
		default: "",
		description: "Product Hunt username, with or without @",
		routing: {
			send: {
				type: "query",
				property: "username",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["producthunt"],
				operation: ["user"],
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
				resource: ["producthunt"],
				operation: ["user"],
			},
		},
		options: [
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number (default: 1)",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
		],
	},
];
