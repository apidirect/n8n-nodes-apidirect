// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const bookingHotelAvailabilityFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Booking.com hotel URL or hotel ID (e.g. `5976188`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["booking"],
				operation: ["hotelAvailability"],
			},
		},
	},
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
				operation: ["hotelAvailability"],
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
				operation: ["hotelAvailability"],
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
				operation: ["hotelAvailability"],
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
				description: "Whether to get a rate with breakfast included",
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
				displayName: "Free Cancellation",
				name: "freeCancellation",
				type: "boolean",
				default: false,
				description: "Whether to get a rate with free cancellation",
				routing: {
					send: {
						type: "query",
						property: "free_cancellation",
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
		],
	},
];
