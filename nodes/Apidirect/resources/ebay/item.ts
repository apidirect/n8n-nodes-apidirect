// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const ebayItemFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "EBay item URL or item ID (e.g. `287070621317`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["ebay"],
				operation: ["item"],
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
				resource: ["ebay"],
				operation: ["item"],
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
				displayName: "Include Description",
				name: "includeDescription",
				type: "boolean",
				default: false,
				description: "Whether to include the seller's full description text",
				routing: {
					send: {
						type: "query",
						property: "include_description",
					},
				},
			},
			{
				displayName: "Zipcode",
				name: "zipcode",
				type: "string",
				default: "",
				description: "Postal code to calculate shipping costs for, in the eBay site's country (e.g. `10001`)",
				routing: {
					send: {
						type: "query",
						property: "zipcode",
					},
				},
			},
		],
	},
];
