// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { etsyCategoryListingsFields } from './categoryListings';
import { etsyListingFields } from './listing';
import { etsyListingReviewsFields } from './listingReviews';
import { etsyListingsFields } from './listings';
import { etsyAutocompleteFields } from './autocomplete';
import { etsyShopFields } from './shop';
import { etsyShopListingsFields } from './shopListings';
import { etsyShopReviewsFields } from './shopReviews';

export const etsyDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["etsy"],
			},
		},
		options: [
			{
				name: "Category Listings",
				value: "categoryListings",
				action: "Get category listings",
				description: "Get the listings in an Etsy category by category path ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/etsy/category/listings",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "listings",
								},
							},
						],
					},
				},
			},
			{
				name: "Listing Details",
				value: "listing",
				action: "Get listing details",
				description: "Get an Etsy listing by URL or listing ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/etsy/listing",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "listing",
								},
							},
						],
					},
				},
			},
			{
				name: "Listing Reviews",
				value: "listingReviews",
				action: "Get listing reviews",
				description: "Get the reviews of an Etsy listing by URL or listing ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/etsy/listing/reviews",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "reviews",
								},
							},
						],
					},
				},
			},
			{
				name: "Listing Search",
				value: "listings",
				action: "Get listing search",
				description: "Search Etsy listings by keyword ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/etsy/listings",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "listings",
								},
							},
						],
					},
				},
			},
			{
				name: "Search Suggestions",
				value: "autocomplete",
				action: "Search suggestions",
				description: "Get the search terms Etsy suggests for a word or phrase ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/etsy/autocomplete",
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
				name: "Shop Details",
				value: "shop",
				action: "Get shop details",
				description: "Get an Etsy shop by URL or shop name ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/etsy/shop",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "shop",
								},
							},
						],
					},
				},
			},
			{
				name: "Shop Listings",
				value: "shopListings",
				action: "Get shop listings",
				description: "Get the listings of an Etsy shop by URL or shop name ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/etsy/shop/listings",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "listings",
								},
							},
						],
					},
				},
			},
			{
				name: "Shop Reviews",
				value: "shopReviews",
				action: "Get shop reviews",
				description: "Get the reviews of an Etsy shop by URL or shop name ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/etsy/shop/reviews",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "reviews",
								},
							},
						],
					},
				},
			},
		],
		default: "categoryListings",
	},
	...etsyCategoryListingsFields,
	...etsyListingFields,
	...etsyListingReviewsFields,
	...etsyListingsFields,
	...etsyAutocompleteFields,
	...etsyShopFields,
	...etsyShopListingsFields,
	...etsyShopReviewsFields,
];
