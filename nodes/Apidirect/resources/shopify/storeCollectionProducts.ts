// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const shopifyStoreCollectionProductsFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Collection URL or collection handle (e.g. `all-products`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["shopify"],
				operation: ["storeCollectionProducts"],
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
				operation: ["storeCollectionProducts"],
			},
		},
		options: [
			{
				displayName: "Domain",
				name: "domain",
				type: "string",
				default: "",
				description: "Store domain (e.g. `gymshark.com`), needed when `URL` is a handle",
				routing: {
					send: {
						type: "query",
						property: "domain",
					},
				},
			},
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
				displayName: "New Arrivals Days",
				name: "newArrivalsDays",
				type: "number",
				default: 0,
				description: "Only products published within this many days (e.g. `30`)",
				routing: {
					send: {
						type: "query",
						property: "new_arrivals_days",
					},
				},
			},
			{
				displayName: "On Sale",
				name: "onSale",
				type: "boolean",
				default: false,
				description: "Whether to return only products with a discounted variant",
				routing: {
					send: {
						type: "query",
						property: "on_sale",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Filters are applied to each page of up to 250 products. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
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
				displayName: "Sku",
				name: "sku",
				type: "string",
				default: "",
				description: "Text a variant's SKU contains (e.g. `TR3MWHE`)",
				routing: {
					send: {
						type: "query",
						property: "sku",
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
				displayName: "Title",
				name: "title",
				type: "string",
				default: "",
				description: "Text the product title contains (e.g. `runner`)",
				routing: {
					send: {
						type: "query",
						property: "title",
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
