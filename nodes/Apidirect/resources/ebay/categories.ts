// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const ebayCategoriesFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["ebay"],
				operation: ["categories"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "At",
						value: "at",
					},
					{
						name: "Au",
						value: "au",
					},
					{
						name: "Ca",
						value: "ca",
					},
					{
						name: "Ch",
						value: "ch",
					},
					{
						name: "De",
						value: "de",
					},
					{
						name: "Es",
						value: "es",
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
						name: "Ie",
						value: "ie",
					},
					{
						name: "It",
						value: "it",
					},
					{
						name: "Nl",
						value: "nl",
					},
					{
						name: "Pl",
						value: "pl",
					},
					{
						name: "Us",
						value: "us",
					},
				],
				default: "us",
				description: "EBay site to use: us (default), gb, de, au, ca, fr, it, es, nl, at, ch, ie, pl",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Text to find in the category name (e.g. `camera`)",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
		],
	},
];
