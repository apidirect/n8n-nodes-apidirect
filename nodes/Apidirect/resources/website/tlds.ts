// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const websiteTldsFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["website"],
				operation: ["tlds"],
			},
		},
		options: [
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Text the TLD contains (e.g. `shop`)",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
		],
	},
];
