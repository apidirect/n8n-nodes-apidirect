// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const shopifyStoreSearchFields: INodeProperties[] = [
	{
		displayName: "Domain",
		name: "domain",
		type: "string",
		default: "",
		description: "Store domain (e.g. `allbirds.com`)",
		routing: {
			send: {
				type: "query",
				property: "domain",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["shopify"],
				operation: ["storeSearch"],
			},
		},
	},
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Search keyword",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["shopify"],
				operation: ["storeSearch"],
			},
		},
	},
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["shopify"],
				operation: ["storeSearch"],
			},
		},
		options: [
			{
				displayName: "In Stock",
				name: "inStock",
				type: "boolean",
				default: false,
				description: "Whether to return only products that can be bought now",
				routing: {
					send: {
						type: "query",
						property: "in_stock",
					},
				},
			},
			{
				displayName: "Max Price",
				name: "maxPrice",
				type: "number",
				default: 0,
				description: "Highest price to include, in the store's currency",
				routing: {
					send: {
						type: "query",
						property: "max_price",
					},
				},
			},
			{
				displayName: "Min Price",
				name: "minPrice",
				type: "number",
				default: 0,
				description: "Lowest price to include, in the store's currency",
				routing: {
					send: {
						type: "query",
						property: "min_price",
					},
				},
			},
			{
				displayName: "Product Type",
				name: "productType",
				type: "string",
				default: "",
				description: "Text the product type contains (e.g. `Shoes`)",
				routing: {
					send: {
						type: "query",
						property: "product_type",
					},
				},
			},
			{
				displayName: "Tags",
				name: "tags",
				type: "string",
				default: "",
				description: "Comma-separated product tags; a product with any of them matches",
				routing: {
					send: {
						type: "query",
						property: "tags",
					},
				},
			},
			{
				displayName: "Types",
				name: "types",
				type: "string",
				default: "product",
				description: "Kinds of result to return, comma-separated: product, collection, page, query (default: product)",
				routing: {
					send: {
						type: "query",
						property: "types",
					},
				},
			},
			{
				displayName: "Vendor",
				name: "vendor",
				type: "string",
				default: "",
				description: "Text the vendor name contains (e.g. `Nike`)",
				routing: {
					send: {
						type: "query",
						property: "vendor",
					},
				},
			},
		],
	},
];
