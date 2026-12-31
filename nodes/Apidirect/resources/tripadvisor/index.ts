// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { tripadvisorAttractionsFields } from './attractions';
import { tripadvisorHotelsFields } from './hotels';
import { tripadvisorLocationFields } from './location';
import { tripadvisorLocationPhotosFields } from './locationPhotos';
import { tripadvisorLocationReviewsFields } from './locationReviews';
import { tripadvisorLocationsFields } from './locations';
import { tripadvisorRestaurantsFields } from './restaurants';

export const tripadvisorDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["tripadvisor"],
			},
		},
		options: [
			{
				name: "Attraction Search",
				value: "attractions",
				action: "Get attraction search",
				description: "Get the attractions in a city or region on Tripadvisor by its page URL or ID ($0.012 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tripadvisor/attractions",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "attractions",
								},
							},
						],
					},
				},
			},
			{
				name: "Hotel Search",
				value: "hotels",
				action: "Get hotel search",
				description: "Get the hotels in a city or region on Tripadvisor by its page URL or ID ($0.012 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tripadvisor/hotels",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "hotels",
								},
							},
						],
					},
				},
			},
			{
				name: "Location Details",
				value: "location",
				action: "Get location details",
				description: "Get a Tripadvisor hotel, restaurant or attraction by page URL or location ID ($0.012 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tripadvisor/location",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "location",
								},
							},
						],
					},
				},
			},
			{
				name: "Location Photos",
				value: "locationPhotos",
				action: "Get location photos",
				description: "Get the photos of a Tripadvisor location by page URL or location ID ($0.012 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/tripadvisor/location/photos",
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
				name: "Location Reviews",
				value: "locationReviews",
				action: "Get location reviews",
				description: "Get traveler reviews of a Tripadvisor location by page URL or location ID ($0.012 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/tripadvisor/location/reviews",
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
				name: "Location Search",
				value: "locations",
				action: "Get location search",
				description: "Search Tripadvisor by keyword for cities and regions, hotels, restaurants, attractions and tours ($0.012 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tripadvisor/locations",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "locations",
								},
							},
						],
					},
				},
			},
			{
				name: "Restaurant Search",
				value: "restaurants",
				action: "Get restaurant search",
				description: "Get the restaurants in a city or region on Tripadvisor by its page URL or ID ($0.012 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tripadvisor/restaurants",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "restaurants",
								},
							},
						],
					},
				},
			},
		],
		default: "attractions",
	},
	...tripadvisorAttractionsFields,
	...tripadvisorHotelsFields,
	...tripadvisorLocationFields,
	...tripadvisorLocationPhotosFields,
	...tripadvisorLocationReviewsFields,
	...tripadvisorLocationsFields,
	...tripadvisorRestaurantsFields,
];
