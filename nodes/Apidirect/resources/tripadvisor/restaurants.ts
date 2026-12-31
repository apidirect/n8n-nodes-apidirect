// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tripadvisorRestaurantsFields: INodeProperties[] = [
	{
		displayName: "Geo ID",
		name: "geoId",
		type: "string",
		default: "",
		description: "Tripadvisor city page URL, or city or region ID (e.g. `189158`)",
		routing: {
			send: {
				type: "query",
				property: "geo_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["tripadvisor"],
				operation: ["restaurants"],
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
				operation: ["restaurants"],
			},
		},
		options: [
			{
				displayName: "Cuisine ID",
				name: "cuisineId",
				type: "string",
				default: "",
				description: "Comma-separated Tripadvisor cuisine IDs (e.g. `4617` for Italian)",
				routing: {
					send: {
						type: "query",
						property: "cuisine_id",
					},
				},
			},
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number, 1-333 (default: 1). Each page returns up to 30 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Price Level",
				name: "priceLevel",
				type: "string",
				default: "",
				description: "Price levels to include, comma-separated: cheap_eats, mid_range, fine_dining",
				routing: {
					send: {
						type: "query",
						property: "price_level",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Featured",
						value: "featured",
					},
					{
						name: "Highest Rated",
						value: "highest_rated",
					},
				],
				default: "featured",
				description: "Sort order: featured (default), highest_rated",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
		],
	},
];
