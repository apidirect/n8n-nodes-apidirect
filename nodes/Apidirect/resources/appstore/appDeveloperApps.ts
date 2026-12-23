// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const appstoreAppDeveloperAppsFields: INodeProperties[] = [
	{
		displayName: "App ID",
		name: "appId",
		type: "string",
		default: "",
		description: "App Store app ID, the number after `ID` in the app's URL (e.g. `324684580`)",
		routing: {
			send: {
				type: "query",
				property: "app_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["appstore"],
				operation: ["appDeveloperApps"],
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
				resource: ["appstore"],
				operation: ["appDeveloperApps"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "App Store storefront country, as a 2-letter code (e.g. `gb`) (default: us)",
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
