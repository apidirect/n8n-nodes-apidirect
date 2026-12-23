// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const g2ProductReviewsFields: INodeProperties[] = [
	{
		displayName: "Product",
		name: "product",
		type: "string",
		default: "",
		description: "Product slug (e.g. `slack`) or G2 product URL",
		routing: {
			send: {
				type: "query",
				property: "product",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["g2"],
				operation: ["productReviews"],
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
				resource: ["g2"],
				operation: ["productReviews"],
			},
		},
		options: [
			{
				displayName: "Category ID",
				name: "categoryId",
				type: "string",
				default: "",
				description: "Category IDs from `filters.category[].value`, comma-separated",
				routing: {
					send: {
						type: "query",
						property: "category_id",
					},
				},
			},
			{
				displayName: "Company Size",
				name: "companySize",
				type: "string",
				default: "",
				description: "Reviewer company sizes, comma-separated: small_business, mid_market, enterprise",
				routing: {
					send: {
						type: "query",
						property: "company_size",
					},
				},
			},
			{
				displayName: "Get Sentiment",
				name: "getSentiment",
				type: "boolean",
				default: false,
				description: "Whether to add AI emotion analysis (dominant emotion, polarity, intensity) to each result. Adds $0.001 per page.",
				routing: {
					send: {
						type: "query",
						property: "get_sentiment",
					},
				},
			},
			{
				displayName: "Industry",
				name: "industry",
				type: "string",
				default: "",
				description: "Reviewer industry IDs from `filters.industry[].value`, comma-separated",
				routing: {
					send: {
						type: "query",
						property: "industry",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-10 (default: 1). Each page returns up to 10 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Words to find in the review text",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
			{
				displayName: "Rating",
				name: "rating",
				type: "number",
				default: 0,
				description: "Star rating of the reviews to return, 1-5",
				routing: {
					send: {
						type: "query",
						property: "rating",
					},
				},
			},
			{
				displayName: "Region",
				name: "region",
				type: "string",
				default: "",
				description: "Reviewer regions, comma-separated: north_america, asia, europe, latin_america, middle_east, africa, anz",
				routing: {
					send: {
						type: "query",
						property: "region",
					},
				},
			},
			{
				displayName: "Role",
				name: "role",
				type: "string",
				default: "",
				description: "Reviewer roles, comma-separated: user, administrator, executive_sponsor, internal_consultant, consultant, agency, analyst, or role IDs from `filters.role[].value`",
				routing: {
					send: {
						type: "query",
						property: "role",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Default",
						value: "default",
					},
					{
						name: "Highest Rated",
						value: "highest_rated",
					},
					{
						name: "Lowest Rated",
						value: "lowest_rated",
					},
					{
						name: "Most Helpful",
						value: "most_helpful",
					},
					{
						name: "Newest",
						value: "newest",
					},
				],
				default: "default",
				description: "Order of the reviews: default (default), newest, most_helpful, highest_rated, lowest_rated",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Theme ID",
				name: "themeId",
				type: "string",
				default: "",
				description: "Pros or cons theme ID from `themes[].theme_id`",
				routing: {
					send: {
						type: "query",
						property: "theme_id",
					},
				},
			},
		],
	},
];
