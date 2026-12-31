// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tripadvisorLocationsFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Search keyword, such as the name of a city, hotel, restaurant or attraction",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["tripadvisor"],
				operation: ["locations"],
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
				resource: ["tripadvisor"],
				operation: ["locations"],
			},
		},
		options: [
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number, 1-101 (default: 1). Each page returns up to 10 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Type",
				name: "type",
				type: "options",
				options: [
					{
						name: "All",
						value: "all",
					},
					{
						name: "Attraction",
						value: "attraction",
					},
					{
						name: "Geo",
						value: "geo",
					},
					{
						name: "Hotel",
						value: "hotel",
					},
					{
						name: "Restaurant",
						value: "restaurant",
					},
					{
						name: "Tour",
						value: "tour",
					},
				],
				default: "all",
				description: "Type of location to return, where geo is a place such as a city or region: all (default), geo, hotel, restaurant, attraction, tour",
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
