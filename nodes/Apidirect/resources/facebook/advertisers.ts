// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const facebookAdvertisersFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Advertiser or page name to search for",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["facebook"],
				operation: ["advertisers"],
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
				operation: ["advertisers"],
			},
		},
		options: [
			{
				displayName: "Ad Type",
				name: "adType",
				type: "options",
				options: [
					{
						name: "All",
						value: "all",
					},
					{
						name: "Political And Issue Ads",
						value: "political_and_issue_ads",
					},
				],
				default: "all",
				description: "Category of ads the advertisers run: all (default), political_and_issue_ads",
				routing: {
					send: {
						type: "query",
						property: "ad_type",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "ALL",
				description: "Country to search in, as a 2-letter code (e.g. US) or ALL (default: ALL)",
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
