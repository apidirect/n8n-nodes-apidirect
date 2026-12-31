// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { aliexpressDealsFields } from './deals';
import { aliexpressProductDescriptionFields } from './productDescription';
import { aliexpressProductFields } from './product';
import { aliexpressProductReviewsFields } from './productReviews';
import { aliexpressProductsFields } from './products';
import { aliexpressProductShippingFields } from './productShipping';
import { aliexpressProductSimilarFields } from './productSimilar';
import { aliexpressStoreFields } from './store';

export const aliexpressDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["aliexpress"],
			},
		},
		options: [
			{
				name: "Deals",
				value: "deals",
				action: "Get deals",
				description: "Search discounted AliExpress products by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/aliexpress/deals",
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
			{
				name: "Product Description",
				value: "productDescription",
				action: "Get product description",
				description: "Get the description of an AliExpress product by URL or product ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/aliexpress/product/description",
					},
				},
			},
			{
				name: "Product Details",
				value: "product",
				action: "Get product details",
				description: "Get an AliExpress product by URL or product ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/aliexpress/product",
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
				description: "Get buyer reviews of an AliExpress product by URL or product ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/aliexpress/product/reviews",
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
				description: "Search AliExpress products by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/aliexpress/products",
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
			{
				name: "Product Shipping",
				value: "productShipping",
				action: "Get product shipping",
				description: "Get the shipping options of an AliExpress product by URL or product ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/aliexpress/product/shipping",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "shipping_options",
								},
							},
						],
					},
				},
			},
			{
				name: "Similar Products",
				value: "productSimilar",
				action: "Get similar products",
				description: "Get products similar to an AliExpress product by URL or product ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/aliexpress/product/similar",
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
			{
				name: "Store Details",
				value: "store",
				action: "Get store details",
				description: "Get an AliExpress store by URL or store ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/aliexpress/store",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "store",
								},
							},
						],
					},
				},
			},
		],
		default: "deals",
	},
	...aliexpressDealsFields,
	...aliexpressProductDescriptionFields,
	...aliexpressProductFields,
	...aliexpressProductReviewsFields,
	...aliexpressProductsFields,
	...aliexpressProductShippingFields,
	...aliexpressProductSimilarFields,
	...aliexpressStoreFields,
];
