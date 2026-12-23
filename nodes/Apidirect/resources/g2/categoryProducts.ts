// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const g2CategoryProductsFields: INodeProperties[] = [
	{
		displayName: "Category",
		name: "category",
		type: "string",
		default: "",
		description: "Category slug (e.g. `crm`) or G2 category URL",
		routing: {
			send: {
				type: "query",
				property: "category",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["g2"],
				operation: ["categoryProducts"],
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
				resource: ["g2"],
				operation: ["categoryProducts"],
			},
		},
		options: [
			{
				displayName: "Feature ID",
				name: "featureId",
				type: "string",
				default: "",
				description: "Feature IDs from `filters.features[].ID`, comma-separated",
				routing: {
					send: {
						type: "query",
						property: "feature_id",
					},
				},
			},
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "",
				description: "Language names from `filters.languages[].name`, comma-separated",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
			{
				displayName: "Min Rating",
				name: "minRating",
				type: "options",
				options: [
					{
						name: "2",
						value: "2",
					},
					{
						name: "3",
						value: "3",
					},
					{
						name: "4",
						value: "4",
					},
					{
						name: "5",
						value: "5",
					},
					{
						name: "Default",
						value: "",
					},
				],
				default: "",
				description: "Minimum average star rating: 2, 3, 4, 5",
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
				description: "Page number (default: 1). Each page returns up to 15 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Pricing",
				name: "pricing",
				type: "string",
				default: "",
				description: "Pricing filters, comma-separated: pricing_available, deals",
				routing: {
					send: {
						type: "query",
						property: "pricing",
					},
				},
			},
			{
				displayName: "Segment",
				name: "segment",
				type: "options",
				options: [
					{
						name: "All",
						value: "all",
					},
					{
						name: "Enterprise",
						value: "enterprise",
					},
					{
						name: "Free",
						value: "free",
					},
					{
						name: "Mid Market",
						value: "mid_market",
					},
					{
						name: "Small Business",
						value: "small_business",
					},
				],
				default: "all",
				description: "Segment of the category ranking: all (default), small_business, mid_market, enterprise, free",
				routing: {
					send: {
						type: "query",
						property: "segment",
					},
				},
			},
			{
				displayName: "Solution Type",
				name: "solutionType",
				type: "options",
				options: [
					{
						name: "All In One",
						value: "all_in_one",
					},
					{
						name: "Best Of Breed",
						value: "best_of_breed",
					},
					{
						name: "Default",
						value: "",
					},
				],
				default: "",
				description: "Solution type: all_in_one, best_of_breed",
				routing: {
					send: {
						type: "query",
						property: "solution_type",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "G2 Score",
						value: "g2_score",
					},
					{
						name: "Popularity",
						value: "popularity",
					},
					{
						name: "Satisfaction",
						value: "satisfaction",
					},
				],
				default: "g2_score",
				description: "Order of the products: g2_score (default), popularity, satisfaction",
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
