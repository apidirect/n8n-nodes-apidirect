// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const yelpBusinessFindFields: INodeProperties[] = [
	{
		displayName: "Name",
		name: "name",
		type: "string",
		default: "",
		description: "Business name to look up (e.g. `Blue Bottle Coffee`)",
		routing: {
			send: {
				type: "query",
				property: "name",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["yelp"],
				operation: ["businessFind"],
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
				operation: ["businessFind"],
			},
		},
		options: [
			{
				displayName: "Location",
				name: "location",
				type: "string",
				default: "",
				description: "City or area to narrow the matches (e.g. `San Francisco`)",
				routing: {
					send: {
						type: "query",
						property: "location",
					},
				},
			},
		],
	},
];
