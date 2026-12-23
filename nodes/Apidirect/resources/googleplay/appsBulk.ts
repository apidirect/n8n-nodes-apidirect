// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googleplayAppsBulkFields: INodeProperties[] = [
	{
		displayName: "App IDs",
		name: "appIds",
		type: "string",
		default: "",
		description: "Up to 100 app IDs (package names), comma-separated (e.g. com.whatsapp,com.spotify.music)",
		routing: {
			send: {
				type: "query",
				property: "app_ids",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["googleplay"],
				operation: ["appsBulk"],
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
				operation: ["appsBulk"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "Two-letter store country code (e.g. us, gb, de) (default: us)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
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
