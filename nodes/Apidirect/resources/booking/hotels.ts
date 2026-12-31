// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const bookingHotelsFields: INodeProperties[] = [
	{
		displayName: "Check In",
		name: "checkIn",
		type: "string",
		default: "",
		description: "Check-in date as `YYYY-MM-DD`",
		routing: {
			send: {
				type: "query",
				property: "check_in",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["booking"],
				operation: ["hotels"],
			},
		},
	},
	{
		displayName: "Check Out",
		name: "checkOut",
		type: "string",
		default: "",
		description: "Check-out date as `YYYY-MM-DD`",
		routing: {
			send: {
				type: "query",
				property: "check_out",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["booking"],
				operation: ["hotels"],
			},
		},
	},
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "City, region or landmark to search in. Provide one of: Query, Destination ID.",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		displayOptions: {
			show: {
				resource: ["booking"],
				operation: ["hotels"],
			},
		},
	},
	{
		displayName: "Destination ID",
		name: "destinationId",
		type: "string",
		default: "",
		description: "Booking.com destination ID from Destination Search (e.g. `-2167973`). Use with `destination_type`. Provide one of: Query, Destination ID.",
		routing: {
			send: {
				type: "query",
				property: "destination_id",
			},
		},
		displayOptions: {
			show: {
				resource: ["booking"],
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
				resource: ["booking"],
				operation: ["hotels"],
			},
		},
		options: [
			{
				displayName: "Adults",
				name: "adults",
				type: "number",
				default: 2,
				description: "Number of adult guests (default: 2)",
				routing: {
					send: {
						type: "query",
						property: "adults",
					},
				},
			},
			{
				displayName: "Breakfast Included",
				name: "breakfastIncluded",
				type: "boolean",
				default: false,
				description: "Whether to only include hotels with breakfast included",
				routing: {
					send: {
						type: "query",
						property: "breakfast_included",
					},
				},
			},
			{
				displayName: "Children Ages",
				name: "childrenAges",
				type: "string",
				default: "",
				description: "Ages of the children, 0-17, comma-separated (e.g. `5,9`)",
				routing: {
					send: {
						type: "query",
						property: "children_ages",
					},
				},
			},
			{
				displayName: "Currency",
				name: "currency",
				type: "string",
				default: "EUR",
				description: "Currency of the prices, as a 3-letter code (default: EUR)",
				routing: {
					send: {
						type: "query",
						property: "currency",
					},
				},
			},
			{
				displayName: "Destination Type",
				name: "destinationType",
				type: "options",
				options: [
					{
						name: "Airport",
						value: "airport",
					},
					{
						name: "City",
						value: "city",
					},
					{
						name: "Country",
						value: "country",
					},
					{
						name: "Default",
						value: "",
					},
					{
						name: "District",
						value: "district",
					},
					{
						name: "Hotel",
						value: "hotel",
					},
					{
						name: "Landmark",
						value: "landmark",
					},
					{
						name: "Region",
						value: "region",
					},
				],
				default: "",
				description: "Type of the destination in `destination_id`, from Destination Search: city, region, district, landmark, airport, hotel, country",
				routing: {
					send: {
						type: "query",
						property: "destination_type",
					},
				},
			},
			{
				displayName: "Filters",
				name: "filters",
				type: "string",
				default: "",
				description: "Filter IDs from `available_filters`, comma-separated (e.g. `ht_id-204,hotelfacility-2`)",
				routing: {
					send: {
						type: "query",
						property: "filters",
					},
				},
			},
			{
				displayName: "Free Cancellation",
				name: "freeCancellation",
				type: "boolean",
				default: false,
				description: "Whether to only include hotels with free cancellation",
				routing: {
					send: {
						type: "query",
						property: "free_cancellation",
					},
				},
			},
			{
				displayName: "Include Filters",
				name: "includeFilters",
				type: "boolean",
				default: false,
				description: "Whether to also return `available_filters`",
				routing: {
					send: {
						type: "query",
						property: "include_filters",
					},
				},
			},
			{
				displayName: "Max Price",
				name: "maxPrice",
				type: "number",
				default: 0,
				description: "Highest price per night to include, in `currency`",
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
				description: "Lowest price per night to include, in `currency`",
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
				description: "Lowest guest rating to include, 1-10",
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
				description: "Page number, 1-41 (default: 1). Each page returns up to 25 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Rooms",
				name: "rooms",
				type: "number",
				default: 1,
				description: "Number of rooms (default: 1)",
				routing: {
					send: {
						type: "query",
						property: "rooms",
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
						name: "Highest Price",
						value: "highest_price",
					},
					{
						name: "Highest Rated",
						value: "highest_rated",
					},
					{
						name: "Highest Stars",
						value: "highest_stars",
					},
					{
						name: "Lowest Price",
						value: "lowest_price",
					},
					{
						name: "Lowest Stars",
						value: "lowest_stars",
					},
					{
						name: "Relevance",
						value: "relevance",
					},
				],
				default: "relevance",
				description: "Sort order: relevance (default), lowest_price, highest_price, highest_rated, best_value, highest_stars, lowest_stars, distance",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Stars",
				name: "stars",
				type: "string",
				default: "",
				description: "Star ratings to include, comma-separated: 1, 2, 3, 4, 5",
				routing: {
					send: {
						type: "query",
						property: "stars",
					},
				},
			},
		],
	},
];
