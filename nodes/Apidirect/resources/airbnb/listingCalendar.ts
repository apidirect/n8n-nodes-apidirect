// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const airbnbListingCalendarFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Airbnb listing URL or listing ID (e.g. `29587529`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["airbnb"],
				operation: ["listingCalendar"],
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
				operation: ["listingCalendar"],
			},
		},
		options: [
			{
				displayName: "Months",
				name: "months",
				type: "number",
				default: 12,
				description: "Number of months to return, starting with the current month, 1-12 (default: 12)",
				routing: {
					send: {
						type: "query",
						property: "months",
					},
				},
			},
		],
	},
];
