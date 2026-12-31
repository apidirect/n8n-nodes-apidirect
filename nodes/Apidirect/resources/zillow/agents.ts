// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const zillowAgentsFields: INodeProperties[] = [
	{
		displayName: "Location",
		name: "location",
		type: "string",
		default: "",
		description: "City, ZIP code, neighborhood or county (e.g. `Austin, TX`)",
		routing: {
			send: {
				type: "query",
				property: "location",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["zillow"],
				operation: ["agents"],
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
				resource: ["zillow"],
				operation: ["agents"],
			},
		},
		options: [
			{
				displayName: "Is Top Agent",
				name: "isTopAgent",
				type: "boolean",
				default: false,
				description: "Whether to return only agents with Zillow's Top Agent badge",
				routing: {
					send: {
						type: "query",
						property: "is_top_agent",
					},
				},
			},
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "",
				description: "Languages the agent speaks, in lowercase and comma-separated (e.g. `spanish,mandarin`)",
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
				description: "Upper end of the agent's price range, in US dollars",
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
				description: "Lower end of the agent's price range, in US dollars",
				routing: {
					send: {
						type: "query",
						property: "min_price",
					},
				},
			},
			{
				displayName: "Name",
				name: "name",
				type: "string",
				default: "",
				description: "Agent name to look for in the location",
				routing: {
					send: {
						type: "query",
						property: "name",
					},
				},
			},
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number, 1-25 (default: 1). Each page returns up to 15 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Specialty",
				name: "specialty",
				type: "string",
				default: "",
				description: "Agent specialties to include, comma-separated: first_time_home_buyers, investment_properties, rentals, military_or_veterans, luxury_homes, new_construction, property_management, senior_communities, relocation, foreclosure, lot_or_land, vacation_short_term_rentals",
				routing: {
					send: {
						type: "query",
						property: "specialty",
					},
				},
			},
		],
	},
];
