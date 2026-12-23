// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const facebookAdvertiserTargetingFields: INodeProperties[] = [
	{
		displayName: "Page ID",
		name: "pageId",
		type: "string",
		default: "",
		description: "Advertiser's numeric page ID (from Advertiser Search or any ad's page_id)",
		routing: {
			send: {
				type: "query",
				property: "page_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["facebook"],
				operation: ["advertiserTargeting"],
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
				resource: ["facebook"],
				operation: ["advertiserTargeting"],
			},
		},
		options: [
			{
				displayName: "Days",
				name: "days",
				type: "options",
				options: [
					{
						name: "30",
						value: "30",
					},
					{
						name: "7",
						value: "7",
					},
					{
						name: "90",
						value: "90",
					},
				],
				default: "30",
				description: "Reporting period in days: 7, 30 (default), 90",
				routing: {
					send: {
						type: "query",
						property: "days",
					},
				},
			},
		],
	},
];
