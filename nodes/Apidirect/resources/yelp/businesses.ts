// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const yelpBusinessesFields: INodeProperties[] = [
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
				operation: ["businesses"],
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
				operation: ["businesses"],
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
				operation: ["businesses"],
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
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Distance",
						value: "distance",
					},
					{
						name: "Rating",
						value: "rating",
					},
					{
						name: "Recommended",
						value: "recommended",
					},
					{
						name: "Review Count",
						value: "review_count",
					},
				],
				default: "recommended",
				description: "Order of results: recommended (default), rating, review_count, distance",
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
