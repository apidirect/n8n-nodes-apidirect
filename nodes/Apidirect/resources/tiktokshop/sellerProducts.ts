// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tiktokshopSellerProductsFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "TikTok Shop store URL or seller ID (e.g. `7495297466480036444`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["tiktokshop"],
				operation: ["sellerProducts"],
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
				resource: ["tiktokshop"],
				operation: ["sellerProducts"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "ID",
						value: "id",
					},
					{
						name: "Jp",
						value: "jp",
					},
					{
						name: "Mx",
						value: "mx",
					},
					{
						name: "My",
						value: "my",
					},
					{
						name: "Ph",
						value: "ph",
					},
					{
						name: "Sg",
						value: "sg",
					},
					{
						name: "Th",
						value: "th",
					},
					{
						name: "Us",
						value: "us",
					},
					{
						name: "Vn",
						value: "vn",
					},
				],
				default: "us",
				description: "TikTok Shop market, as a two-letter country code: us (default), my, sg, th, ph, vn, ID, jp, mx",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 20 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
		],
	},
];
