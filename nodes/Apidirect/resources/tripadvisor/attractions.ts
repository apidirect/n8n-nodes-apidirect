// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tripadvisorAttractionsFields: INodeProperties[] = [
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
				operation: ["attractions"],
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
				operation: ["attractions"],
			},
		},
		options: [
			{
				displayName: "Category ID",
				name: "categoryId",
				type: "string",
				default: "",
				description: "Comma-separated Tripadvisor attraction category IDs (e.g. `49` for museums)",
				routing: {
					send: {
						type: "query",
						property: "category_id",
					},
				},
			},
			{
				displayName: "Min Rating",
				name: "minRating",
				type: "number",
				default: 0,
				description: "Lowest average rating to include, 2-5",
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
						name: "Traveler Favorites",
						value: "traveler_favorites",
					},
					{
						name: "Traveler Ranked",
						value: "traveler_ranked",
					},
				],
				default: "traveler_favorites",
				description: "Sort order: traveler_favorites (default), traveler_ranked",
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
