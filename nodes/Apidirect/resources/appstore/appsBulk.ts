// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const appstoreAppsBulkFields: INodeProperties[] = [
	{
		displayName: "App IDs",
		name: "appIds",
		type: "string",
		default: "",
		description: "App Store app IDs, comma-separated, up to 200 (e.g. `324684580,310633997`)",
		routing: {
			send: {
				type: "query",
				property: "app_ids",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["appstore"],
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
				resource: ["appstore"],
				operation: ["appsBulk"],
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
			{
				displayName: "Include Seller",
				name: "includeSeller",
				type: "boolean",
				default: false,
				description: "Whether to add each app's developer contact email",
				routing: {
					send: {
						type: "query",
						property: "include_seller",
					},
				},
			},
			{
				displayName: "Seller Country",
				name: "sellerCountry",
				type: "string",
				default: "",
				description: "EU storefront to read the seller details from, as a 2-letter code (e.g. `de`)",
				routing: {
					send: {
						type: "query",
						property: "seller_country",
					},
				},
			},
		],
	},
];
