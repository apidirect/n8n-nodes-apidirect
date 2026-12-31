// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tripadvisorHotelsFields: INodeProperties[] = [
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
				operation: ["hotels"],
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
				operation: ["hotels"],
			},
		},
		options: [
			{
				displayName: "Max Price",
				name: "maxPrice",
				type: "number",
				default: 0,
				description: "Highest nightly price to include, in USD",
				routing: {
					send: {
						type: "query",
						property: "max_price",
					},
				},
			},
			{
				displayName: "Min Price",
				name: "minPrice",
				type: "number",
				default: 0,
				description: "Lowest nightly price to include, in USD",
				routing: {
					send: {
						type: "query",
						property: "min_price",
					},
				},
			},
			{
				displayName: "Min Rating",
				name: "minRating",
				type: "number",
				default: 0,
				description: "Lowest average rating to include, 1-5",
				routing: {
					send: {
						type: "query",
						property: "min_rating",
					},
				},
			},
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number, 1-100 (default: 1). Each page returns up to 30 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Best Value",
						value: "best_value",
					},
					{
						name: "Distance",
						value: "distance",
					},
					{
						name: "Lowest Price",
						value: "lowest_price",
					},
					{
						name: "Traveler Ranked",
						value: "traveler_ranked",
					},
				],
				default: "traveler_ranked",
				description: "Sort order: traveler_ranked (default), best_value, lowest_price, distance",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Travelers Choice",
				name: "travelersChoice",
				type: "boolean",
				default: false,
				description: "Whether to return only Travelers' Choice award winners",
				routing: {
					send: {
						type: "query",
						property: "travelers_choice",
					},
				},
			},
		],
	},
];
