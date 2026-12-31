// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const ebayDealsFields: INodeProperties[] = [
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
				operation: ["deals"],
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
						name: "Gb",
						value: "gb",
					},
					{
						name: "It",
						value: "it",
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
				description: "EBay site to use: us (default), gb, de, au, ca, it, es, at, ch, pl",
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
