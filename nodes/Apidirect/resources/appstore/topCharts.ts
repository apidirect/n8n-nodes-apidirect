// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const appstoreTopChartsFields: INodeProperties[] = [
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
				operation: ["topCharts"],
			},
		},
		options: [
			{
				displayName: "Category",
				name: "category",
				type: "string",
				default: "",
				description: "Category ID to filter the chart by, from Categories (e.g. `6014` for Games)",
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
						name: "New",
						value: "new",
					},
					{
						name: "New Free",
						value: "new_free",
					},
					{
						name: "New Paid",
						value: "new_paid",
					},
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
				description: "Chart to return: top_free (default), top_paid, top_grossing, new_free, new_paid, new",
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
				description: "App Store storefront country, as a 2-letter code (e.g. `gb`) (default: us)",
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
						name: "Ipad",
						value: "ipad",
					},
					{
						name: "Iphone",
						value: "iphone",
					},
				],
				default: "iphone",
				description: "Device the chart is for: iphone (default), ipad",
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
