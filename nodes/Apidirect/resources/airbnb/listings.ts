// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const airbnbListingsFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "City, region or area to search (e.g. `Lisbon, Portugal`)",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["airbnb"],
				operation: ["listings"],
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
				resource: ["airbnb"],
				operation: ["listings"],
			},
		},
		options: [
			{
				displayName: "Adults",
				name: "adults",
				type: "number",
				default: 1,
				description: "Number of adults (default: 1)",
				routing: {
					send: {
						type: "query",
						property: "adults",
					},
				},
			},
			{
				displayName: "Amenities",
				name: "amenities",
				type: "string",
				default: "",
				description: "Amenities the listing must have, comma-separated: wifi, kitchen, washer, dryer, air_conditioning, heating, pool, hot_tub, free_parking, ev_charger, tv, self_check_in, pets_allowed, gym, breakfast, dedicated_workspace, elevator, smoke_alarm, fireplace, bbq_grill, waterfront, beachfront",
				routing: {
					send: {
						type: "query",
						property: "amenities",
					},
				},
			},
			{
				displayName: "Check In",
				name: "checkIn",
				type: "string",
				default: "",
				description: "Check-in date, as `YYYY-MM-DD`",
				routing: {
					send: {
						type: "query",
						property: "check_in",
					},
				},
			},
			{
				displayName: "Check Out",
				name: "checkOut",
				type: "string",
				default: "",
				description: "Check-out date, as `YYYY-MM-DD`",
				routing: {
					send: {
						type: "query",
						property: "check_out",
					},
				},
			},
			{
				displayName: "Children",
				name: "children",
				type: "number",
				default: 0,
				description: "Number of children aged 2 to 12",
				routing: {
					send: {
						type: "query",
						property: "children",
					},
				},
			},
			{
				displayName: "Currency",
				name: "currency",
				type: "string",
				default: "EUR",
				description: "Currency of the prices, as a 3-letter code (e.g. `USD`) (default: EUR)",
				routing: {
					send: {
						type: "query",
						property: "currency",
					},
				},
			},
			{
				displayName: "Free Cancellation",
				name: "freeCancellation",
				type: "boolean",
				default: false,
				description: "Whether to return only listings with free cancellation",
				routing: {
					send: {
						type: "query",
						property: "free_cancellation",
					},
				},
			},
			{
				displayName: "Infants",
				name: "infants",
				type: "number",
				default: 0,
				description: "Number of infants under 2",
				routing: {
					send: {
						type: "query",
						property: "infants",
					},
				},
			},
			{
				displayName: "Instant Book",
				name: "instantBook",
				type: "boolean",
				default: false,
				description: "Whether to return only listings that can be booked instantly",
				routing: {
					send: {
						type: "query",
						property: "instant_book",
					},
				},
			},
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "en",
				description: "Language of the returned text, as a 2-letter code (e.g. `es`) (default: en)",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
			{
				displayName: "Max Price",
				name: "maxPrice",
				type: "number",
				default: 0,
				description: "Highest price per night to include, in the currency set by `currency`",
				routing: {
					send: {
						type: "query",
						property: "max_price",
					},
				},
			},
			{
				displayName: "Min Bathrooms",
				name: "minBathrooms",
				type: "number",
				default: 0,
				description: "Minimum number of bathrooms, 1-8",
				routing: {
					send: {
						type: "query",
						property: "min_bathrooms",
					},
				},
			},
			{
				displayName: "Min Bedrooms",
				name: "minBedrooms",
				type: "number",
				default: 0,
				description: "Minimum number of bedrooms, 0-8",
				routing: {
					send: {
						type: "query",
						property: "min_bedrooms",
					},
				},
			},
			{
				displayName: "Min Beds",
				name: "minBeds",
				type: "number",
				default: 0,
				description: "Minimum number of beds, 1-8",
				routing: {
					send: {
						type: "query",
						property: "min_beds",
					},
				},
			},
			{
				displayName: "Min Price",
				name: "minPrice",
				type: "number",
				default: 0,
				description: "Lowest price per night to include, in the currency set by `currency`",
				routing: {
					send: {
						type: "query",
						property: "min_price",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-14 (default: 1). Each page returns up to 30 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Pets Allowed",
				name: "petsAllowed",
				type: "boolean",
				default: false,
				description: "Whether to return only listings that allow pets",
				routing: {
					send: {
						type: "query",
						property: "pets_allowed",
					},
				},
			},
			{
				displayName: "Property Type",
				name: "propertyType",
				type: "string",
				default: "",
				description: "Property types to include, comma-separated: house, apartment, guesthouse, hotel",
				routing: {
					send: {
						type: "query",
						property: "property_type",
					},
				},
			},
			{
				displayName: "Room Type",
				name: "roomType",
				type: "string",
				default: "",
				description: "Room types to include, comma-separated: entire_home, private_room, shared_room, hotel_room",
				routing: {
					send: {
						type: "query",
						property: "room_type",
					},
				},
			},
			{
				displayName: "Superhost",
				name: "superhost",
				type: "boolean",
				default: false,
				description: "Whether to return only Superhost listings",
				routing: {
					send: {
						type: "query",
						property: "superhost",
					},
				},
			},
		],
	},
];
