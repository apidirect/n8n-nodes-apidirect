// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { zillowAgentFields } from './agent';
import { zillowAgentsFields } from './agents';
import { zillowPropertiesBulkFields } from './propertiesBulk';
import { zillowPropertyCompsFields } from './propertyComps';
import { zillowPropertyValueHistoryFields } from './propertyValueHistory';
import { zillowPropertyAgentFields } from './propertyAgent';
import { zillowAutocompleteFields } from './autocomplete';
import { zillowPropertiesByCoordinatesFields } from './propertiesByCoordinates';
import { zillowMarketFields } from './market';
import { zillowPropertiesNewFields } from './propertiesNew';
import { zillowPropertyFields } from './property';
import { zillowPropertiesFields } from './properties';
import { zillowPropertiesByUrlFields } from './propertiesByUrl';
import { zillowPropertyScoresFields } from './propertyScores';

export const zillowDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["zillow"],
			},
		},
		options: [
			{
				name: "Agent Profile",
				value: "agent",
				action: "Get agent profile",
				description: "Get a Zillow agent's profile by username or profile URL ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/agent",
					},
				},
			},
			{
				name: "Agent Search",
				value: "agents",
				action: "Get agent search",
				description: "Search Zillow real estate agents by city, ZIP code, neighborhood or county ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/agents",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "agents",
								},
							},
						],
					},
				},
			},
			{
				name: "Bulk Property Details",
				value: "propertiesBulk",
				action: "Get bulk property details",
				description: "Get up to 25 Zillow properties in one request by property ID (zpid) or URL ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/properties/bulk",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "properties",
								},
							},
						],
					},
				},
			},
			{
				name: "Comparable Homes",
				value: "propertyComps",
				action: "Get comparable homes",
				description: "Get homes comparable to a Zillow property by URL or property ID (zpid) ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/property/comps",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "comps",
								},
							},
						],
					},
				},
			},
			{
				name: "Home Value History",
				value: "propertyValueHistory",
				action: "Get home value history",
				description: "Get the Zestimate history of a Zillow property by URL or property ID (zpid) ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/property/value-history",
					},
				},
			},
			{
				name: "Listing Agent",
				value: "propertyAgent",
				action: "Get listing agent",
				description: "Get the listing agent and brokerage of a Zillow property by URL or property ID (zpid) ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/property/agent",
					},
				},
			},
			{
				name: "Location Autocomplete",
				value: "autocomplete",
				action: "Get location autocomplete",
				description: "Get Zillow location suggestions for a partial city, ZIP code, neighborhood, county or street address ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/autocomplete",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "suggestions",
								},
							},
						],
					},
				},
			},
			{
				name: "Map Area Search",
				value: "propertiesByCoordinates",
				action: "Get map area search",
				description: "Search Zillow homes inside a map area set by its north, south, east and west edges ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/properties/by-coordinates",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "properties",
								},
							},
						],
					},
				},
			},
			{
				name: "Market Trends",
				value: "market",
				action: "Get market trends",
				description: "Get Zillow housing market figures for a city, ZIP code, neighborhood or county ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/market",
					},
				},
			},
			{
				name: "New Listings",
				value: "propertiesNew",
				action: "Get new listings",
				description: "Get the latest new and changed Zillow listings in the US and Canada, newest first ($0.01 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/properties/new",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "properties",
								},
							},
						],
					},
				},
			},
			{
				name: "Property Details",
				value: "property",
				action: "Get property details",
				description: "Get a Zillow property by URL or property ID (zpid) ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/property",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "property",
								},
							},
						],
					},
				},
			},
			{
				name: "Property Search",
				value: "properties",
				action: "Get property search",
				description: "Search Zillow homes for sale, for rent or recently sold by city, ZIP code, neighborhood, county or street address ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/properties",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "properties",
								},
							},
						],
					},
				},
			},
			{
				name: "Search by URL",
				value: "propertiesByUrl",
				action: "Search by URL",
				description: "Run a Zillow search from its URL ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/properties/by-url",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "properties",
								},
							},
						],
					},
				},
			},
			{
				name: "Walk and Transit Scores",
				value: "propertyScores",
				action: "Get walk and transit scores",
				description: "Get the Walk Score, Transit Score and Bike Score of a Zillow property by URL or property ID (zpid) ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/zillow/property/scores",
					},
				},
			},
		],
		default: "agent",
	},
	...zillowAgentFields,
	...zillowAgentsFields,
	...zillowPropertiesBulkFields,
	...zillowPropertyCompsFields,
	...zillowPropertyValueHistoryFields,
	...zillowPropertyAgentFields,
	...zillowAutocompleteFields,
	...zillowPropertiesByCoordinatesFields,
	...zillowMarketFields,
	...zillowPropertiesNewFields,
	...zillowPropertyFields,
	...zillowPropertiesFields,
	...zillowPropertiesByUrlFields,
	...zillowPropertyScoresFields,
];
