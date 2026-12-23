// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googleplayCategoriesFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["googleplay"],
				operation: ["categories"],
			},
		},
		options: [
			{
				displayName: "Type",
				name: "type",
				type: "options",
				options: [
					{
						name: "Apps",
						value: "apps",
					},
					{
						name: "Default",
						value: "",
					},
					{
						name: "Games",
						value: "games",
					},
					{
						name: "Kids",
						value: "kids",
					},
				],
				default: "",
				description: "Kind of categories to list: apps, games, kids",
				routing: {
					send: {
						type: "query",
						property: "type",
					},
				},
			},
		],
	},
];
