// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const bookingHotelFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Booking.com hotel URL (e.g. `https://www.booking.com/hotel/tr/celine-taxim.html`)",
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
				operation: ["hotel"],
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
				operation: ["hotel"],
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
				operation: ["hotel"],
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
				operation: ["hotel"],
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
