// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const ebayItemsFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Search keyword",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["ebay"],
				operation: ["items"],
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
				resource: ["ebay"],
				operation: ["items"],
			},
		},
		options: [
			{
				displayName: "Auction",
				name: "auction",
				type: "boolean",
				default: false,
				description: "Whether to return only auctions",
				routing: {
					send: {
						type: "query",
						property: "auction",
					},
				},
			},
			{
				displayName: "Best Offer",
				name: "bestOffer",
				type: "boolean",
				default: false,
				description: "Whether to return only listings that accept Best Offers",
				routing: {
					send: {
						type: "query",
						property: "best_offer",
					},
				},
			},
			{
				displayName: "Buy It Now",
				name: "buyItNow",
				type: "boolean",
				default: false,
				description: "Whether to return only Buy It Now listings",
				routing: {
					send: {
						type: "query",
						property: "buy_it_now",
					},
				},
			},
			{
				displayName: "Category",
				name: "category",
				type: "string",
				default: "",
				description: "Category ID from `/v1/ebay/categories` (e.g. `625`)",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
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
						name: "For Parts",
						value: "for_parts",
					},
					{
						name: "New",
						value: "new",
					},
					{
						name: "Open Box",
						value: "open_box",
					},
					{
						name: "Refurbished",
						value: "refurbished",
					},
					{
						name: "Used",
						value: "used",
					},
				],
				default: "",
				description: "Item condition: new, open_box, refurbished, used, for_parts",
				routing: {
					send: {
						type: "query",
						property: "condition",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "At",
						value: "at",
					},
					{
						name: "Au",
						value: "au",
					},
					{
						name: "Ca",
						value: "ca",
					},
					{
						name: "Ch",
						value: "ch",
					},
					{
						name: "De",
						value: "de",
					},
					{
						name: "Es",
						value: "es",
					},
					{
						name: "Fr",
						value: "fr",
					},
					{
						name: "Gb",
						value: "gb",
					},
					{
						name: "Ie",
						value: "ie",
					},
					{
						name: "It",
						value: "it",
					},
					{
						name: "Nl",
						value: "nl",
					},
					{
						name: "Pl",
						value: "pl",
					},
					{
						name: "Us",
						value: "us",
					},
				],
				default: "us",
				description: "EBay site to use: us (default), gb, de, au, ca, fr, it, es, nl, at, ch, ie, pl",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Free Shipping",
				name: "freeShipping",
				type: "boolean",
				default: false,
				description: "Whether to return only listings with free shipping",
				routing: {
					send: {
						type: "query",
						property: "free_shipping",
					},
				},
			},
			{
				displayName: "Item Location",
				name: "itemLocation",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Domestic",
						value: "domestic",
					},
					{
						name: "Regional",
						value: "regional",
					},
					{
						name: "Worldwide",
						value: "worldwide",
					},
				],
				default: "",
				description: "Where the item is: `domestic`, `regional` (North America on `us` and `ca`, the European Union on European sites) or `worldwide`",
				routing: {
					send: {
						type: "query",
						property: "item_location",
					},
				},
			},
			{
				displayName: "Max Price",
				name: "maxPrice",
				type: "number",
				default: 0,
				description: "Highest price to include, in the site's currency",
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
				description: "Lowest price to include, in the site's currency",
				routing: {
					send: {
						type: "query",
						property: "min_price",
					},
				},
			},
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number, 1-68 (default: 1). Each page returns up to 240 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Pickup Radius",
				name: "pickupRadius",
				type: "options",
				options: [
					{
						name: "10",
						value: "10",
					},
					{
						name: "100",
						value: "100",
					},
					{
						name: "200",
						value: "200",
					},
					{
						name: "25",
						value: "25",
					},
					{
						name: "50",
						value: "50",
					},
					{
						name: "500",
						value: "500",
					},
				],
				default: "25",
				description: "Distance from `pickup_zipcode` in miles: 10, 25 (default), 50, 100, 200, 500",
				routing: {
					send: {
						type: "query",
						property: "pickup_radius",
					},
				},
			},
			{
				displayName: "Pickup Zipcode",
				name: "pickupZipcode",
				type: "string",
				default: "",
				description: "UK postcode to search around for items to collect in person, for country `gb` only (e.g. `SW1A 1AA`)",
				routing: {
					send: {
						type: "query",
						property: "pickup_zipcode",
					},
				},
			},
			{
				displayName: "Returns Accepted",
				name: "returnsAccepted",
				type: "boolean",
				default: false,
				description: "Whether to return only listings that accept returns",
				routing: {
					send: {
						type: "query",
						property: "returns_accepted",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Ending Soonest",
						value: "ending_soonest",
					},
					{
						name: "Highest Price",
						value: "highest_price",
					},
					{
						name: "Lowest Price",
						value: "lowest_price",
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
				description: "Sort order: relevance (default), newest, ending_soonest, lowest_price, highest_price",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Zipcode",
				name: "zipcode",
				type: "string",
				default: "",
				description: "Postal code to calculate shipping costs for, in the eBay site's country (e.g. `10001`)",
				routing: {
					send: {
						type: "query",
						property: "zipcode",
					},
				},
			},
		],
	},
];
