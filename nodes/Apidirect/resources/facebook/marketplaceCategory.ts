// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const facebookMarketplaceCategoryFields: INodeProperties[] = [
	{
		displayName: "Category",
		name: "category",
		type: "options",
		options: [
			{
				name: "Apparel",
				value: "apparel",
			},
			{
				name: "Classifieds",
				value: "classifieds",
			},
			{
				name: "Default",
				value: "",
			},
			{
				name: "Electronics",
				value: "electronics",
			},
			{
				name: "Entertainment",
				value: "entertainment",
			},
			{
				name: "Family",
				value: "family",
			},
			{
				name: "Free",
				value: "free",
			},
			{
				name: "Garden",
				value: "garden",
			},
			{
				name: "Hobbies",
				value: "hobbies",
			},
			{
				name: "Home",
				value: "home",
			},
			{
				name: "Home Improvements",
				value: "home_improvements",
			},
			{
				name: "Instruments",
				value: "instruments",
			},
			{
				name: "Pets",
				value: "pets",
			},
			{
				name: "Property For Sale",
				value: "property_for_sale",
			},
			{
				name: "Property Rentals",
				value: "property_rentals",
			},
			{
				name: "Sports",
				value: "sports",
			},
			{
				name: "Toys",
				value: "toys",
			},
			{
				name: "Vehicles",
				value: "vehicles",
			},
		],
		default: "",
		description: "Marketplace category: apparel, classifieds, electronics, entertainment, family, free, garden, hobbies, home, home_improvements, instruments, pets, property_for_sale, property_rentals, sports, toys, vehicles",
		routing: {
			send: {
				type: "query",
				property: "category",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["facebook"],
				operation: ["marketplaceCategory"],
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
				resource: ["facebook"],
				operation: ["marketplaceCategory"],
			},
		},
		options: [
			{
				displayName: "Condition",
				name: "condition",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "New",
						value: "new",
					},
					{
						name: "Used Fair",
						value: "used_fair",
					},
					{
						name: "Used Good",
						value: "used_good",
					},
					{
						name: "Used Like New",
						value: "used_like_new",
					},
				],
				default: "",
				description: "Item condition: new, used_like_new, used_good, used_fair",
				routing: {
					send: {
						type: "query",
						property: "condition",
					},
				},
			},
			{
				displayName: "Delivery",
				name: "delivery",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Local Pickup",
						value: "local_pickup",
					},
					{
						name: "Shipping",
						value: "shipping",
					},
				],
				default: "",
				description: "Delivery method: local_pickup, shipping",
				routing: {
					send: {
						type: "query",
						property: "delivery",
					},
				},
			},
			{
				displayName: "Location",
				name: "location",
				type: "string",
				default: "nyc",
				description: "US metro (albuquerque, anchorage, atlanta, austin, baltimore, boise, boston, buffalo, charlotte, chicago, cincinnati, cleveland, columbus, dallas, denver, detroit, honolulu, houston, indianapolis, jacksonville, kansascity, la, louisville, memphis, miami, milwaukee, minneapolis, nashville, neworleans, nyc, omaha, orlando, philly, phoenix, pittsburgh, portland, raleigh, richmond, saltlakecity, sanantonio, sandiego, sanfrancisco, seattle, stlouis, tampa, tucson, vegas) or the Facebook location ID of any city (e.g. `110843418940484`), from /v1/facebook/locations (default: nyc)",
				routing: {
					send: {
						type: "query",
						property: "location",
					},
				},
			},
			{
				displayName: "Max Price",
				name: "maxPrice",
				type: "number",
				default: 0,
				description: "Highest price to include",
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
				description: "Lowest price to include",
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
				description: "Number of pages to fetch, 1-12 (default: 1). Each page returns up to 24 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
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
						name: "Lowest Price",
						value: "lowest_price",
					},
					{
						name: "Nearest",
						value: "nearest",
					},
					{
						name: "Newest",
						value: "newest",
					},
					{
						name: "Relevance",
						value: "relevance",
					},
				],
				default: "relevance",
				description: "Sort order: relevance (default), newest, lowest_price, highest_price, nearest",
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
