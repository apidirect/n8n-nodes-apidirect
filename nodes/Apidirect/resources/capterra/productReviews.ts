// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const capterraProductReviewsFields: INodeProperties[] = [
	{
		displayName: "Product",
		name: "product",
		type: "string",
		default: "",
		description: "Capterra product ID (e.g. 135003), product page URL or product name",
		routing: {
			send: {
				type: "query",
				property: "product",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["capterra"],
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
				resource: ["capterra"],
				operation: ["productReviews"],
			},
		},
		options: [
			{
				displayName: "Company Size",
				name: "companySize",
				type: "string",
				default: "",
				description: "Reviewer company sizes, comma-separated: self_employed, 2-10, 11-50, 51-200, 201-500, 501-1000, 1001-5000, 5001-10000, 10001+",
				routing: {
					send: {
						type: "query",
						property: "company_size",
					},
				},
			},
			{
				displayName: "Frequency",
				name: "frequency",
				type: "string",
				default: "",
				description: "How often the reviewer uses the product, comma-separated: daily, weekly, monthly, few_times_a_year",
				routing: {
					send: {
						type: "query",
						property: "frequency",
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
				description: "Reviewer industry IDs on a country site, comma-separated",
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
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 25 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Rating",
				name: "rating",
				type: "string",
				default: "",
				description: "Overall star ratings, comma-separated (e.g. 4,5)",
				routing: {
					send: {
						type: "query",
						property: "rating",
					},
				},
			},
			{
				displayName: "Reviewer Country",
				name: "reviewerCountry",
				type: "string",
				default: "",
				description: "Reviewer countries on a country site, as 2-letter codes, comma-separated",
				routing: {
					send: {
						type: "query",
						property: "reviewer_country",
					},
				},
			},
			{
				displayName: "Role",
				name: "role",
				type: "string",
				default: "",
				description: "Reviewer roles, comma-separated: user, administrator, other",
				routing: {
					send: {
						type: "query",
						property: "role",
					},
				},
			},
			{
				displayName: "Site",
				name: "site",
				type: "string",
				default: "com",
				description: "Capterra site, by domain ending (e.g. com, co.uk, com.au) (default: com)",
				routing: {
					send: {
						type: "query",
						property: "site",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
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
				default: "most_helpful",
				description: "Order of the reviews: most_helpful (default), newest, highest_rated, lowest_rated",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Time Used",
				name: "timeUsed",
				type: "string",
				default: "",
				description: "Lengths of use, comma-separated (e.g. less_than_1_year,1-3_years)",
				routing: {
					send: {
						type: "query",
						property: "time_used",
					},
				},
			},
			{
				displayName: "Topic",
				name: "topic",
				type: "string",
				default: "",
				description: "Review topics from review_topics of Product Details, comma-separated (e.g. Pricing)",
				routing: {
					send: {
						type: "query",
						property: "topic",
					},
				},
			},
		],
	},
];
