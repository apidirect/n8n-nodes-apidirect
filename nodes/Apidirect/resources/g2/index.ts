// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { g2CategoriesFields } from './categories';
import { g2CategoryProductsFields } from './categoryProducts';
import { g2ProductAlternativesFields } from './productAlternatives';
import { g2ProductsAutocompleteFields } from './productsAutocomplete';
import { g2ProductFields } from './product';
import { g2ProductFeaturesFields } from './productFeatures';
import { g2ProductIntegrationsFields } from './productIntegrations';
import { g2ProductPricingFields } from './productPricing';
import { g2ProductReviewsFields } from './productReviews';
import { g2ProductsFields } from './products';
import { g2ReviewFields } from './review';
import { g2SellerFields } from './seller';
import { g2SellersFields } from './sellers';

export const g2Description: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["g2"],
			},
		},
		options: [
			{
				name: "Categories",
				value: "categories",
				action: "Get categories",
				description: "Get the G2 category directory ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/categories",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "categories",
								},
							},
						],
					},
				},
			},
			{
				name: "Category Products",
				value: "categoryProducts",
				action: "Get category products",
				description: "Get the products in a G2 category in ranking order, by slug or URL ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/category/products",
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
				name: "Product Alternatives",
				value: "productAlternatives",
				action: "Get product alternatives",
				description: "Get the top alternatives to a G2 product by slug or URL ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/product/alternatives",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "alternatives",
								},
							},
						],
					},
				},
			},
			{
				name: "Product Autocomplete",
				value: "productsAutocomplete",
				action: "Get product autocomplete",
				description: "Get G2 product suggestions for a partial name ($0.002 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/products/autocomplete",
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
				name: "Product Details",
				value: "product",
				action: "Get product details",
				description: "Get a G2 product profile by slug or URL ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/product",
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
				name: "Product Features",
				value: "productFeatures",
				action: "Get product features",
				description: "Get a G2 product's feature list by slug or URL ($0.006 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/product/features",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "groups",
								},
							},
						],
					},
				},
			},
			{
				name: "Product Integrations",
				value: "productIntegrations",
				action: "Get product integrations",
				description: "Get the products a G2 product integrates with, by slug or URL ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/product/integrations",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "integrations",
								},
							},
						],
					},
				},
			},
			{
				name: "Product Pricing",
				value: "productPricing",
				action: "Get product pricing",
				description: "Get a G2 product's pricing by slug or URL ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/product/pricing",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "plans",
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
				description: "Get a G2 product's reviews by slug or URL ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/product/reviews",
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
				description: "Search G2 for software products by keyword ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/products",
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
				name: "Review Details",
				value: "review",
				action: "Get review details",
				description: "Get a single G2 review by its URL ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/review",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "review",
								},
							},
						],
					},
				},
			},
			{
				name: "Seller Details",
				value: "seller",
				action: "Get seller details",
				description: "Get a G2 seller profile by slug or URL ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/seller",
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
				name: "Seller Search",
				value: "sellers",
				action: "Get seller search",
				description: "Search G2 for software sellers by keyword ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/g2/sellers",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "sellers",
								},
							},
						],
					},
				},
			},
		],
		default: "categories",
	},
	...g2CategoriesFields,
	...g2CategoryProductsFields,
	...g2ProductAlternativesFields,
	...g2ProductsAutocompleteFields,
	...g2ProductFields,
	...g2ProductFeaturesFields,
	...g2ProductIntegrationsFields,
	...g2ProductPricingFields,
	...g2ProductReviewsFields,
	...g2ProductsFields,
	...g2ReviewFields,
	...g2SellerFields,
	...g2SellersFields,
];
