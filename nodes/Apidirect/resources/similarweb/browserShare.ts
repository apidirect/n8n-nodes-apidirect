// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const similarwebBrowserShareFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["similarweb"],
				operation: ["browserShare"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "",
				description: "2-letter country code, worldwide when empty",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Device",
				name: "device",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Desktop",
						value: "desktop",
					},
					{
						name: "Tablet",
						value: "tablet",
					},
				],
				default: "",
				description: "Device type, all devices when empty: desktop, tablet",
				routing: {
					send: {
						type: "query",
						property: "device",
					},
				},
			},
		],
	},
];
