// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { tiktokshopBestSellersFields } from './bestSellers';
import { tiktokshopProductsBulkFields } from './productsBulk';
import { tiktokshopCategoriesFields } from './categories';
import { tiktokshopCategoryProductsFields } from './categoryProducts';
import { tiktokshopDealsFields } from './deals';
import { tiktokshopFlashSalesFields } from './flashSales';
import { tiktokshopProductFields } from './product';
import { tiktokshopProductReviewsFields } from './productReviews';
import { tiktokshopProductsFields } from './products';
import { tiktokshopRecommendedFields } from './recommended';
import { tiktokshopProductRelatedFields } from './productRelated';
import { tiktokshopSellerProductsFields } from './sellerProducts';
import { tiktokshopSellerFields } from './seller';
import { tiktokshopSellersFields } from './sellers';

export const tiktokshopDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["tiktokshop"],
			},
		},
		options: [
			{
				name: "Best Sellers",
				value: "bestSellers",
				action: "Get best sellers",
				description: "Get TikTok Shop's best-selling products in the US, in rank order ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/best-sellers",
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
				name: "Bulk Product Details",
				value: "productsBulk",
				action: "Get bulk product details",
				description: "Get up to 15 TikTok Shop products in the US in one request, by product ID or URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/products/bulk",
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
				name: "Categories",
				value: "categories",
				action: "Get categories",
				description: "Get TikTok Shop categories for a market ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/categories",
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
				description: "Get the products in a TikTok Shop category by category ID, in any of ten markets ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/category/products",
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
				name: "Deals",
				value: "deals",
				action: "Get deals",
				description: "Get the discounted products on TikTok Shop's deals page in the US ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/deals",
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
				name: "Flash Sales",
				value: "flashSales",
				action: "Get flash sales",
				description: "Get the products on TikTok Shop's flash sales page in the US or Japan ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/flash-sales",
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
				description: "Get a TikTok Shop product by URL or product ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/product",
					},
				},
			},
			{
				name: "Product Reviews",
				value: "productReviews",
				action: "Get product reviews",
				description: "Get customer reviews of a TikTok Shop product by URL or product ID ($0.0075 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/product/reviews",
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
				description: "Search TikTok Shop products in the US by keyword ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/products",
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
				name: "Recommended Products",
				value: "recommended",
				action: "Get recommended products",
				description: "Get the products TikTok Shop recommends to shoppers in the US ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/recommended",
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
				name: "Related Products",
				value: "productRelated",
				action: "Get related products",
				description: "Get products related to a TikTok Shop product by URL or product ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/product/related",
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
				name: "Seller Products",
				value: "sellerProducts",
				action: "Get seller products",
				description: "Get the products a TikTok Shop seller lists, by store URL or seller ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/seller/products",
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
				name: "Seller Profile",
				value: "seller",
				action: "Get seller profile",
				description: "Get a TikTok Shop seller's profile by seller ID, store URL or any product the seller lists ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/seller",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "seller",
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
				description: "Search TikTok Shop sellers in the US by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/tiktokshop/sellers",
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
		default: "bestSellers",
	},
	...tiktokshopBestSellersFields,
	...tiktokshopProductsBulkFields,
	...tiktokshopCategoriesFields,
	...tiktokshopCategoryProductsFields,
	...tiktokshopDealsFields,
	...tiktokshopFlashSalesFields,
	...tiktokshopProductFields,
	...tiktokshopProductReviewsFields,
	...tiktokshopProductsFields,
	...tiktokshopRecommendedFields,
	...tiktokshopProductRelatedFields,
	...tiktokshopSellerProductsFields,
	...tiktokshopSellerFields,
	...tiktokshopSellersFields,
];
