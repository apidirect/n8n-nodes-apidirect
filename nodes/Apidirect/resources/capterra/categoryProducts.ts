// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const capterraCategoryProductsFields: INodeProperties[] = [
	{
		displayName: "Category",
		name: "category",
		type: "string",
		default: "",
		description: "Category slug (e.g. project-management-software), category URL or category name",
		routing: {
			send: {
				type: "query",
				property: "category",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["capterra"],
				operation: ["categoryProducts"],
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
				resource: ["capterra"],
				operation: ["categoryProducts"],
			},
		},
		options: [
			{
				displayName: "Company Size",
				name: "companySize",
				type: "string",
				default: "",
				description: "Company sizes of the products' reviewers, comma-separated (e.g. 2-10,11-50)",
				routing: {
					send: {
						type: "query",
						property: "company_size",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "De",
						value: "de",
					},
					{
						name: "Us",
						value: "us",
					},
				],
				default: "us",
				description: "Visitor country the listing is shown for: us (default), de",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Deployment",
				name: "deployment",
				type: "string",
				default: "",
				description: "Deployment types, comma-separated (e.g. cloud,on_premise_windows)",
				routing: {
					send: {
						type: "query",
						property: "deployment",
					},
				},
			},
			{
				displayName: "Features",
				name: "features",
				type: "string",
				default: "",
				description: "Feature IDs from category_features, comma-separated",
				routing: {
					send: {
						type: "query",
						property: "features",
					},
				},
			},
			{
				displayName: "Industry",
				name: "industry",
				type: "string",
				default: "",
				description: "Industries of the products' reviewers in snake case, comma-separated (e.g. accounting,construction)",
				routing: {
					send: {
						type: "query",
						property: "industry",
					},
				},
			},
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number (default: 1)",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Pricing Options",
				name: "pricingOptions",
				type: "string",
				default: "",
				description: "Pricing options, comma-separated (e.g. free_trial,free_version)",
				routing: {
					send: {
						type: "query",
						property: "pricing_options",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Words to find in the category's products",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Alphabetical",
						value: "alphabetical",
					},
					{
						name: "Highest Rated",
						value: "highest_rated",
					},
					{
						name: "Most Reviews",
						value: "most_reviews",
					},
					{
						name: "Sponsored",
						value: "sponsored",
					},
				],
				default: "sponsored",
				description: "Order of the products: sponsored (default), highest_rated, most_reviews, alphabetical",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Users",
				name: "users",
				type: "string",
				default: "",
				description: "Business sizes the product serves, comma-separated (e.g. small_business,midsize)",
				routing: {
					send: {
						type: "query",
						property: "users",
					},
				},
			},
		],
	},
];
