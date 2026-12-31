// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { bookingDestinationsFields } from './destinations';
import { bookingHotelAvailabilityFields } from './hotelAvailability';
import { bookingHotelFields } from './hotel';
import { bookingHotelReviewsFields } from './hotelReviews';
import { bookingHotelsFields } from './hotels';

export const bookingDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["booking"],
			},
		},
		options: [
			{
				name: "Destination Search",
				value: "destinations",
				action: "Get destination search",
				description: "Search Booking.com destinations by name: cities, regions, districts, landmarks, airports and hotels ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/booking/destinations",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "destinations",
								},
							},
						],
					},
				},
			},
			{
				name: "Hotel Availability",
				value: "hotelAvailability",
				action: "Get hotel availability",
				description: "Check whether a Booking.com hotel is available for given dates and guests, by URL or hotel ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/booking/hotel/availability",
					},
				},
			},
			{
				name: "Hotel Details",
				value: "hotel",
				action: "Get hotel details",
				description: "Get a Booking.com hotel by URL ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/booking/hotel",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "hotel",
								},
							},
						],
					},
				},
			},
			{
				name: "Hotel Reviews",
				value: "hotelReviews",
				action: "Get hotel reviews",
				description: "Get guest reviews of a Booking.com hotel by URL ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/booking/hotel/reviews",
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
				name: "Hotel Search",
				value: "hotels",
				action: "Get hotel search",
				description: "Search Booking.com hotels in a city, region or landmark for given dates and guests ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/booking/hotels",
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
		],
		default: "destinations",
	},
	...bookingDestinationsFields,
	...bookingHotelAvailabilityFields,
	...bookingHotelFields,
	...bookingHotelReviewsFields,
	...bookingHotelsFields,
];
