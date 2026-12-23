// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googleplayAppPermissionsFields: INodeProperties[] = [
	{
		displayName: "App ID",
		name: "appId",
		type: "string",
		default: "",
		description: "App ID, the package name (e.g. com.whatsapp)",
		routing: {
			send: {
				type: "query",
				property: "app_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["googleplay"],
				operation: ["appPermissions"],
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
				resource: ["googleplay"],
				operation: ["appPermissions"],
			},
		},
		options: [
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "en",
				description: "Language code (e.g. en, de, ja) (default: en)",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
		],
	},
];
