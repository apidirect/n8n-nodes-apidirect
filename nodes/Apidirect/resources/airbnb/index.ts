// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { airbnbListingCalendarFields } from './listingCalendar';
import { airbnbListingFields } from './listing';
import { airbnbListingHostFields } from './listingHost';
import { airbnbListingReviewsFields } from './listingReviews';
import { airbnbListingsFields } from './listings';
import { airbnbAutocompleteFields } from './autocomplete';

export const airbnbDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["airbnb"],
			},
		},
		options: [
			{
				name: "Listing Calendar",
				value: "listingCalendar",
				action: "Get listing calendar",
				description: "Get the availability calendar of an Airbnb listing by URL or listing ID, for up to 12 months ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/airbnb/listing/calendar",
					},
				},
			},
			{
				name: "Listing Details",
				value: "listing",
				action: "Get listing details",
				description: "Get an Airbnb listing by URL or listing ID ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/airbnb/listing",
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
				name: "Listing Host",
				value: "listingHost",
				action: "Get listing host",
				description: "Get the host of an Airbnb listing by listing URL or listing ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/airbnb/listing/host",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "host",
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
				description: "Get guest reviews of an Airbnb listing by URL or listing ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/airbnb/listing/reviews",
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
				description: "Search Airbnb listings by location ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/airbnb/listings",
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
				name: "Location Autocomplete",
				value: "autocomplete",
				action: "Get location autocomplete",
				description: "Get Airbnb location suggestions for a partial place name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/airbnb/autocomplete",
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
		],
		default: "listingCalendar",
	},
	...airbnbListingCalendarFields,
	...airbnbListingFields,
	...airbnbListingHostFields,
	...airbnbListingReviewsFields,
	...airbnbListingsFields,
	...airbnbAutocompleteFields,
];
