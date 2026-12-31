// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { walmartProductFields } from './product';
import { walmartProductReviewsFields } from './productReviews';
import { walmartProductsFields } from './products';

export const walmartDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["walmart"],
			},
		},
		options: [
			{
				name: "Product Details",
				value: "product",
				action: "Get product details",
				description: "Get a Walmart product by URL or item ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/walmart/product",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "product",
								},
							},
						],
					},
				},
			},
			{
				name: "Product Reviews",
				value: "productReviews",
				action: "Get product reviews",
				description: "Get customer reviews of a Walmart product by URL or item ID ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/walmart/product/reviews",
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
				name: "Product Search",
				value: "products",
				action: "Get product search",
				description: "Search Walmart products by keyword ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/walmart/products",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "products",
								},
							},
						],
					},
				},
			},
		],
		default: "product",
	},
	...walmartProductFields,
	...walmartProductReviewsFields,
	...walmartProductsFields,
];
