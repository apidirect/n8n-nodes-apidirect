// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const tiktokshopSellerFields: INodeProperties[] = [
	{
		displayName: "Seller ID",
		name: "sellerId",
		type: "string",
		default: "",
		description: "Seller ID or store URL of a US seller (e.g. `7495297466480036444`). Provide one of: Seller ID, Product ID.",
		routing: {
			send: {
				type: "query",
				property: "seller_id",
			},
		},
		displayOptions: {
			show: {
				resource: ["tiktokshop"],
				operation: ["seller"],
			},
		},
	},
	{
		displayName: "Product ID",
		name: "productId",
		type: "string",
		default: "",
		description: "ID or URL of any product the seller lists, for a seller in any market (e.g. `1730071339155624540`). Provide one of: Seller ID, Product ID.",
		routing: {
			send: {
				type: "query",
				property: "product_id",
			},
		},
		displayOptions: {
			show: {
				resource: ["tiktokshop"],
				operation: ["seller"],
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
				resource: ["tiktokshop"],
				operation: ["seller"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "Gb",
						value: "gb",
					},
					{
						name: "ID",
						value: "id",
					},
					{
						name: "Jp",
						value: "jp",
					},
					{
						name: "Mx",
						value: "mx",
					},
					{
						name: "My",
						value: "my",
					},
					{
						name: "Ph",
						value: "ph",
					},
					{
						name: "Sg",
						value: "sg",
					},
					{
						name: "Th",
						value: "th",
					},
					{
						name: "Us",
						value: "us",
					},
					{
						name: "Vn",
						value: "vn",
					},
				],
				default: "us",
				description: "TikTok Shop market of the product passed as `product_id`, as a two-letter country code: us (default), gb, my, sg, th, ph, vn, ID, jp, mx",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
		],
	},
];
