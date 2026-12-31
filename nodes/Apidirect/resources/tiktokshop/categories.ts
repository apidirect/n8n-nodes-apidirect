// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tiktokshopCategoriesFields: INodeProperties[] = [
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
				operation: ["categories"],
			},
		},
		options: [
			{
				displayName: "Category ID",
				name: "categoryId",
				type: "string",
				default: "",
				description: "ID of the category whose subcategories to return (e.g. `601450`); leave out for the top-level categories",
				routing: {
					send: {
						type: "query",
						property: "category_id",
					},
				},
			},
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
		],
	},
];
