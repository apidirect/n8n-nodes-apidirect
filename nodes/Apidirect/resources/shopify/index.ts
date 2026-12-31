// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { shopifyStoreCollectionFields } from './storeCollection';
import { shopifyStoreCollectionProductsFields } from './storeCollectionProducts';
import { shopifyStoreProductFields } from './storeProduct';
import { shopifyStoreProductRecommendationsFields } from './storeProductRecommendations';
import { shopifyStoreCollectionsFields } from './storeCollections';
import { shopifyStoreContactsFields } from './storeContacts';
import { shopifyStoreFields } from './store';
import { shopifyStorePagesFields } from './storePages';
import { shopifyStoreProductsFields } from './storeProducts';
import { shopifyStoreSearchFields } from './storeSearch';

export const shopifyDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["shopify"],
			},
		},
		options: [
			{
				name: "Collection Details",
				value: "storeCollection",
				action: "Get collection details",
				description: "Get a Shopify collection by URL, or by store domain and collection handle ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/shopify/store/collection",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "collection",
								},
							},
						],
					},
				},
			},
			{
				name: "Collection Products",
				value: "storeCollectionProducts",
				action: "Get collection products",
				description: "Get the products in a Shopify collection by URL, or by store domain and collection handle ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/shopify/store/collection/products",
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
				value: "storeProduct",
				action: "Get product details",
				description: "Get a Shopify product by URL, or by store domain and product handle ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/shopify/store/product",
					},
				},
			},
			{
				name: "Product Recommendations",
				value: "storeProductRecommendations",
				action: "Get product recommendations",
				description: "Get the products a Shopify store recommends for a given product, by product URL or by store domain and product handle ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/shopify/store/product/recommendations",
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
				name: "Store Collections",
				value: "storeCollections",
				action: "Get store collections",
				description: "Get a Shopify store's collections by domain ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/shopify/store/collections",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "collections",
								},
							},
						],
					},
				},
			},
			{
				name: "Store Contacts",
				value: "storeContacts",
				action: "Get store contacts",
				description: "Get a Shopify store's business contact details by domain ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/shopify/store/contacts",
					},
				},
			},
			{
				name: "Store Details",
				value: "store",
				action: "Get store details",
				description: "Get a Shopify store's details by domain ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/shopify/store",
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
			{
				name: "Store Pages",
				value: "storePages",
				action: "Get store pages",
				description: "Get the pages a Shopify store has published, such as About and size guide pages, by domain ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/shopify/store/pages",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "store_pages",
								},
							},
						],
					},
				},
			},
			{
				name: "Store Products",
				value: "storeProducts",
				action: "Get store products",
				description: "Get a Shopify store's products by domain ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/shopify/store/products",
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
				name: "Store Search",
				value: "storeSearch",
				action: "Get store search",
				description: "Search a Shopify store by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/shopify/store/search",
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
		default: "storeCollection",
	},
	...shopifyStoreCollectionFields,
	...shopifyStoreCollectionProductsFields,
	...shopifyStoreProductFields,
	...shopifyStoreProductRecommendationsFields,
	...shopifyStoreCollectionsFields,
	...shopifyStoreContactsFields,
	...shopifyStoreFields,
	...shopifyStorePagesFields,
	...shopifyStoreProductsFields,
	...shopifyStoreSearchFields,
];
