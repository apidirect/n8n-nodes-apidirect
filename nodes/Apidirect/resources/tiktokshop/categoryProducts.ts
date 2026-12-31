// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tiktokshopCategoryProductsFields: INodeProperties[] = [
	{
		displayName: "Category ID",
		name: "categoryId",
		type: "string",
		default: "",
		description: "Category ID (e.g. `601615`)",
		routing: {
			send: {
				type: "query",
				property: "category_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["tiktokshop"],
				operation: ["categoryProducts"],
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
				operation: ["categoryProducts"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "Gb",
						value: "gb",
					},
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
				description: "TikTok Shop market, as a two-letter country code: us (default), gb, my, sg, th, ph, vn, ID, jp, mx",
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
				description: "Number of pages to fetch, 1-5 (default: 1). Each page returns up to 25 results. Each page fetched is billed as one request.",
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
