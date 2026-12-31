// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const similarwebAppFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Google Play or App Store URL, package name (e.g. `com.spotify.music`) or App Store ID (e.g. `1095459556`).",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["similarweb"],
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
				resource: ["similarweb"],
				operation: ["app"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "Br",
						value: "br",
					},
					{
						name: "De",
						value: "de",
					},
					{
						name: "Us",
						value: "us",
					},
				],
				default: "us",
				description: "Country the ranks are for: us (default), de, br",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Store",
				name: "store",
				type: "options",
				options: [
					{
						name: "Apple",
						value: "apple",
					},
					{
						name: "Default",
						value: "",
					},
					{
						name: "Google",
						value: "google",
					},
				],
				default: "",
				description: "App store the app is in: google, apple",
				routing: {
					send: {
						type: "query",
						property: "store",
					},
				},
			},
		],
	},
];
