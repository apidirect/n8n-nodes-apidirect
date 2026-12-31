// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const zillowPropertiesByCoordinatesFields: INodeProperties[] = [
	{
		displayName: "North",
		name: "north",
		type: "number",
		default: 0,
		description: "Latitude of the northern edge of the map area (e.g. `30.3`)",
		routing: {
			send: {
				type: "query",
				property: "north",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["zillow"],
				operation: ["propertiesByCoordinates"],
			},
		},
	},
	{
		displayName: "South",
		name: "south",
		type: "number",
		default: 0,
		description: "Latitude of the southern edge of the map area (e.g. `30.24`)",
		routing: {
			send: {
				type: "query",
				property: "south",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["zillow"],
				operation: ["propertiesByCoordinates"],
			},
		},
	},
	{
		displayName: "East",
		name: "east",
		type: "number",
		default: 0,
		description: "Longitude of the eastern edge of the map area (e.g. `-97.7`)",
		routing: {
			send: {
				type: "query",
				property: "east",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["zillow"],
				operation: ["propertiesByCoordinates"],
			},
		},
	},
	{
		displayName: "West",
		name: "west",
		type: "number",
		default: 0,
		description: "Longitude of the western edge of the map area (e.g. `-97.78`)",
		routing: {
			send: {
				type: "query",
				property: "west",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["zillow"],
				operation: ["propertiesByCoordinates"],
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
				operation: ["propertiesByCoordinates"],
			},
		},
		options: [
			{
				displayName: "Home Type",
				name: "homeType",
				type: "string",
				default: "",
				description: "Home types to include, comma-separated: house, condo, townhouse, multi_family, land, manufactured, apartment",
				routing: {
					send: {
						type: "query",
						property: "home_type",
					},
				},
			},
			{
				displayName: "Keywords",
				name: "keywords",
				type: "string",
				default: "",
				description: "Words to look for in the listing (e.g. `pool`)",
				routing: {
					send: {
						type: "query",
						property: "keywords",
					},
				},
			},
			{
				displayName: "Max Days On Market",
				name: "maxDaysOnMarket",
				type: "number",
				default: 0,
				description: "Maximum number of days on Zillow (e.g. `7`)",
				routing: {
					send: {
						type: "query",
						property: "max_days_on_market",
					},
				},
			},
			{
				displayName: "Max Hoa Fee",
				name: "maxHoaFee",
				type: "number",
				default: 0,
				description: "Highest HOA fee to include, in US dollars a month",
				routing: {
					send: {
						type: "query",
						property: "max_hoa_fee",
					},
				},
			},
			{
				displayName: "Max Lot Sqft",
				name: "maxLotSqft",
				type: "number",
				default: 0,
				description: "Maximum lot size in square feet",
				routing: {
					send: {
						type: "query",
						property: "max_lot_sqft",
					},
				},
			},
			{
				displayName: "Max Price",
				name: "maxPrice",
				type: "number",
				default: 0,
				description: "Highest price to include, in US dollars",
				routing: {
					send: {
						type: "query",
						property: "max_price",
					},
				},
			},
			{
				displayName: "Max Sqft",
				name: "maxSqft",
				type: "number",
				default: 0,
				description: "Maximum living area in square feet",
				routing: {
					send: {
						type: "query",
						property: "max_sqft",
					},
				},
			},
			{
				displayName: "Max Year Built",
				name: "maxYearBuilt",
				type: "number",
				default: 0,
				description: "Latest year built (e.g. `2024`)",
				routing: {
					send: {
						type: "query",
						property: "max_year_built",
					},
				},
			},
			{
				displayName: "Min Bathrooms",
				name: "minBathrooms",
				type: "number",
				default: 0,
				description: "Minimum number of bathrooms",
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
				description: "Minimum number of bedrooms",
				routing: {
					send: {
						type: "query",
						property: "min_bedrooms",
					},
				},
			},
			{
				displayName: "Min Lot Sqft",
				name: "minLotSqft",
				type: "number",
				default: 0,
				description: "Minimum lot size in square feet",
				routing: {
					send: {
						type: "query",
						property: "min_lot_sqft",
					},
				},
			},
			{
				displayName: "Min Price",
				name: "minPrice",
				type: "number",
				default: 0,
				description: "Lowest price to include, in US dollars",
				routing: {
					send: {
						type: "query",
						property: "min_price",
					},
				},
			},
			{
				displayName: "Min Sqft",
				name: "minSqft",
				type: "number",
				default: 0,
				description: "Minimum living area in square feet",
				routing: {
					send: {
						type: "query",
						property: "min_sqft",
					},
				},
			},
			{
				displayName: "Min Year Built",
				name: "minYearBuilt",
				type: "number",
				default: 0,
				description: "Earliest year built (e.g. `2010`)",
				routing: {
					send: {
						type: "query",
						property: "min_year_built",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 41 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Sold Within",
				name: "soldWithin",
				type: "options",
				options: [
					{
						name: "12m",
						value: "12m",
					},
					{
						name: "24m",
						value: "24m",
					},
					{
						name: "36m",
						value: "36m",
					},
					{
						name: "6m",
						value: "6m",
					},
				],
				default: "12m",
				description: "How far back to look for sold homes, used with `status=sold`: 6m, 12m (default), 24m, 36m",
				routing: {
					send: {
						type: "query",
						property: "sold_within",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Highest Price",
						value: "highest_price",
					},
					{
						name: "Highest Zestimate",
						value: "highest_zestimate",
					},
					{
						name: "Lowest Price",
						value: "lowest_price",
					},
					{
						name: "Lowest Zestimate",
						value: "lowest_zestimate",
					},
					{
						name: "Relevance",
						value: "relevance",
					},
				],
				default: "relevance",
				description: "Sort order: relevance (default), highest_price, lowest_price, highest_zestimate, lowest_zestimate",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Status",
				name: "status",
				type: "options",
				options: [
					{
						name: "For Rent",
						value: "for_rent",
					},
					{
						name: "For Sale",
						value: "for_sale",
					},
					{
						name: "Sold",
						value: "sold",
					},
				],
				default: "for_sale",
				description: "Listing status to search: for_sale (default), for_rent, sold",
				routing: {
					send: {
						type: "query",
						property: "status",
					},
				},
			},
		],
	},
];
