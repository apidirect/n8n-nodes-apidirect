// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { yelpBusinessesAreaFields } from './businessesArea';
import { yelpBusinessFields } from './business';
import { yelpBusinessLookupFields } from './businessLookup';
import { yelpBusinessMenuFields } from './businessMenu';
import { yelpBusinessPhotosFields } from './businessPhotos';
import { yelpBusinessReviewsFields } from './businessReviews';
import { yelpBusinessesFields } from './businesses';
import { yelpBusinessFindFields } from './businessFind';
import { yelpBusinessDishesFields } from './businessDishes';
import { yelpBusinessHighlightsFields } from './businessHighlights';

export const yelpDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["yelp"],
			},
		},
		options: [
			{
				name: "Area Search",
				value: "businessesArea",
				action: "Get area search",
				description: "Search Yelp businesses for a keyword across a whole city or area, 25 per page ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/yelp/businesses/area",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "businesses",
								},
							},
						],
					},
				},
			},
			{
				name: "Business Details",
				value: "business",
				action: "Get business details",
				description: "Get a Yelp business's full profile by business ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/yelp/business",
					},
				},
			},
			{
				name: "Business ID Lookup",
				value: "businessLookup",
				action: "Get business id lookup",
				description: "Get a Yelp business ID from a yelp.com/biz/ business page URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/yelp/business/lookup",
					},
				},
			},
			{
				name: "Business Menu",
				value: "businessMenu",
				action: "Get business menu",
				description: "Get a restaurant's menu on Yelp by business ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/yelp/business/menu",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "sections",
								},
							},
						],
					},
				},
			},
			{
				name: "Business Photos",
				value: "businessPhotos",
				action: "Get business photos",
				description: "Get the photos on a Yelp business's page by business ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/yelp/business/photos",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "photos",
								},
							},
						],
					},
				},
			},
			{
				name: "Business Reviews",
				value: "businessReviews",
				action: "Get business reviews",
				description: "Get a Yelp business's reviews by business ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/yelp/business/reviews",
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
				name: "Business Search",
				value: "businesses",
				action: "Get business search",
				description: "Search Yelp businesses by keyword and location ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/yelp/businesses",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "businesses",
								},
							},
						],
					},
				},
			},
			{
				name: "Find Business",
				value: "businessFind",
				action: "Get find business",
				description: "Find a Yelp business by name, optionally narrowed by city ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/yelp/business/find",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "businesses",
								},
							},
						],
					},
				},
			},
			{
				name: "Popular Dishes",
				value: "businessDishes",
				action: "Get popular dishes",
				description: "Get a restaurant's popular dishes on Yelp by business ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/yelp/business/dishes",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "dishes",
								},
							},
						],
					},
				},
			},
			{
				name: "Review Highlights",
				value: "businessHighlights",
				action: "Get review highlights",
				description: "Get a Yelp business's review highlights by business ID: the recurring phrases in its reviews, each with a snippet from a review that uses it ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/yelp/business/highlights",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "highlights",
								},
							},
						],
					},
				},
			},
		],
		default: "businessesArea",
	},
	...yelpBusinessesAreaFields,
	...yelpBusinessFields,
	...yelpBusinessLookupFields,
	...yelpBusinessMenuFields,
	...yelpBusinessPhotosFields,
	...yelpBusinessReviewsFields,
	...yelpBusinessesFields,
	...yelpBusinessFindFields,
	...yelpBusinessDishesFields,
	...yelpBusinessHighlightsFields,
];
