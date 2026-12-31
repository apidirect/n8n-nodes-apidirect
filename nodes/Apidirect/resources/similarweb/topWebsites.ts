// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const similarwebTopWebsitesFields: INodeProperties[] = [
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
				operation: ["topWebsites"],
			},
		},
		options: [
			{
				displayName: "Category",
				name: "category",
				type: "string",
				default: "",
				description: "Category from Website Categories (e.g. `finance`). Returns 5 websites when used with `country`.",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "",
				description: "2-letter country code, worldwide when empty",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Subcategory",
				name: "subcategory",
				type: "string",
				default: "",
				description: "Subcategory from Website Categories (e.g. `music`), used with `category`",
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
