// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const yelpBusinessesAreaFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "What to search for: a keyword, service or category (e.g. `pizza`, `plumbers`)",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["yelp"],
				operation: ["businessesArea"],
			},
		},
	},
	{
		displayName: "Location",
		name: "location",
		type: "string",
		default: "",
		description: "City and state, or area, to search (e.g. `San Francisco, CA`)",
		routing: {
			send: {
				type: "query",
				property: "location",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["yelp"],
				operation: ["businessesArea"],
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
				resource: ["yelp"],
				operation: ["businessesArea"],
			},
		},
		options: [
			{
				displayName: "Include Contacts",
				name: "includeContacts",
				type: "boolean",
				default: false,
				description: "Whether to add each business's email addresses, phone numbers and social profiles, along with the full details",
				routing: {
					send: {
						type: "query",
						property: "include_contacts",
					},
				},
			},
			{
				displayName: "Include Details",
				name: "includeDetails",
				type: "boolean",
				default: false,
				description: "Whether to add each business's website, phone, full address, opening hours, claimed status, owner and menu links",
				routing: {
					send: {
						type: "query",
						property: "include_details",
					},
				},
			},
			{
				displayName: "Include Owner",
				name: "includeOwner",
				type: "boolean",
				default: false,
				description: "Whether to add the owner's name, role and bio, the year established, specialties and the business's own description",
				routing: {
					send: {
						type: "query",
						property: "include_owner",
					},
				},
			},
			{
				displayName: "Latitude",
				name: "lat",
				type: "number",
				default: 0,
				description: "Latitude of the middle point to search around",
				routing: {
					send: {
						type: "query",
						property: "lat",
					},
				},
			},
			{
				displayName: "Longitude",
				name: "lng",
				type: "number",
				default: 0,
				description: "Longitude of the middle point to search around",
				routing: {
					send: {
						type: "query",
						property: "lng",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-40 (default: 1). Each page returns up to 25 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Radius Km",
				name: "radiusKm",
				type: "number",
				default: 12,
				description: "Distance around the middle point to search, in km, 1-40 (default: 12)",
				routing: {
					send: {
						type: "query",
						property: "radius_km",
					},
				},
			},
		],
	},
];
