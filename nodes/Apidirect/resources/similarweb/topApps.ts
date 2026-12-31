// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const similarwebTopAppsFields: INodeProperties[] = [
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
		description: "App store the chart is from: google, apple",
		routing: {
			send: {
				type: "query",
				property: "store",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["similarweb"],
				operation: ["topApps"],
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
				operation: ["topApps"],
			},
		},
		options: [
			{
				displayName: "Category",
				name: "category",
				type: "string",
				default: "",
				description: "Category from App Categories (e.g. `games`)",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
			{
				displayName: "Chart",
				name: "chart",
				type: "options",
				options: [
					{
						name: "Top Free",
						value: "top_free",
					},
					{
						name: "Top Grossing",
						value: "top_grossing",
					},
					{
						name: "Top Paid",
						value: "top_paid",
					},
				],
				default: "top_free",
				description: "Chart to return: top_free (default), top_paid, top_grossing",
				routing: {
					send: {
						type: "query",
						property: "chart",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "2-letter country code (default: us)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Date",
				name: "date",
				type: "string",
				default: "",
				description: "Day of the chart (YYYY-MM-DD), latest when empty",
				routing: {
					send: {
						type: "query",
						property: "date",
					},
				},
			},
			{
				displayName: "Device",
				name: "device",
				type: "options",
				options: [
					{
						name: "Ipad",
						value: "ipad",
					},
					{
						name: "Iphone",
						value: "iphone",
					},
				],
				default: "iphone",
				description: "Device the App Store chart is for: iphone (default), ipad",
				routing: {
					send: {
						type: "query",
						property: "device",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Store Rank",
						value: "store_rank",
					},
					{
						name: "Usage Rank",
						value: "usage_rank",
					},
				],
				default: "store_rank",
				description: "Sort order (`usage_rank` needs `store=google`): store_rank (default), usage_rank",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Subcategory",
				name: "subcategory",
				type: "string",
				default: "",
				description: "Subcategory from App Categories (e.g. `action`), used with `category`",
				routing: {
					send: {
						type: "query",
						property: "subcategory",
					},
				},
			},
		],
	},
];
