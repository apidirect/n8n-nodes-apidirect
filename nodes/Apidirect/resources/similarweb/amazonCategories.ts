// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const similarwebAmazonCategoriesFields: INodeProperties[] = [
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
				operation: ["amazonCategories"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "Ca",
						value: "ca",
					},
					{
						name: "De",
						value: "de",
					},
					{
						name: "Fr",
						value: "fr",
					},
					{
						name: "Gb",
						value: "gb",
					},
					{
						name: "It",
						value: "it",
					},
					{
						name: "Us",
						value: "us",
					},
				],
				default: "us",
				description: "Country of the Amazon marketplace: us (default), ca, gb, de, fr, it",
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
