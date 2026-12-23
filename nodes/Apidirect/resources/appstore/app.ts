// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const appstoreAppFields: INodeProperties[] = [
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
				operation: ["app"],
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
				operation: ["app"],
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
				description: "Whether to add the EU seller's name, trader status, email, phone and address",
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
