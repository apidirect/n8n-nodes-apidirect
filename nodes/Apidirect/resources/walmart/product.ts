// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const walmartProductFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Walmart product URL or item ID (e.g. `985675140`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["walmart"],
				operation: ["product"],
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
				resource: ["walmart"],
				operation: ["product"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "Ca",
						value: "ca",
					},
					{
						name: "Mx",
						value: "mx",
					},
					{
						name: "Us",
						value: "us",
					},
				],
				default: "us",
				description: "Walmart site: us (default), mx, ca",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
		],
	},
];
