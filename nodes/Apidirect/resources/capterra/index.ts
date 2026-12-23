// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { capterraCategoriesFields } from './categories';
import { capterraCategoryProductsFields } from './categoryProducts';
import { capterraProductAlternativesFields } from './productAlternatives';
import { capterraProductsAutocompleteFields } from './productsAutocomplete';
import { capterraProductsCompareFields } from './productsCompare';
import { capterraProductFields } from './product';
import { capterraProductPricingFields } from './productPricing';
import { capterraProductReviewsFields } from './productReviews';
import { capterraProductsFields } from './products';
import { capterraSitemapFields } from './sitemap';

export const capterraDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["capterra"],
			},
		},
		options: [
			{
				name: "Categories",
				value: "categories",
				action: "Get categories",
				description: "Get Capterra's software category directory, optionally filtered by text in the category name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/capterra/categories",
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
				description: "List the software products in a Capterra category ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/capterra/category/products",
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
				description: "Get Capterra's top alternatives to a product by ID, URL or name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/capterra/product/alternatives",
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
				description: "Get Capterra's search suggestions for a partial product or category name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/capterra/products/autocomplete",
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
				name: "Product Comparison",
				value: "productsCompare",
				action: "Get product comparison",
				description: "Compare Capterra products side by side in one category ($0.006 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/capterra/products/compare",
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
				description: "Get a Capterra product's full profile by ID, URL or name ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/capterra/product",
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
				name: "Product Pricing",
				value: "productPricing",
				action: "Get product pricing",
				description: "Get a Capterra product's pricing page by ID, URL or name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/capterra/product/pricing",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "pricing",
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
				description: "Get a Capterra product's reviews with full text ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/capterra/product/reviews",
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
				description: "Search Capterra for software products by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/capterra/products",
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
				name: "Sitemap",
				value: "sitemap",
				action: "Get sitemap",
				description: "Get every Capterra product ID, 4,000 per page ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/capterra/sitemap",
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
		default: "categories",
	},
	...capterraCategoriesFields,
	...capterraCategoryProductsFields,
	...capterraProductAlternativesFields,
	...capterraProductsAutocompleteFields,
	...capterraProductsCompareFields,
	...capterraProductFields,
	...capterraProductPricingFields,
	...capterraProductReviewsFields,
	...capterraProductsFields,
	...capterraSitemapFields,
];
