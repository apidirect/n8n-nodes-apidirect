// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const glassdoorCompanyReviewsFields: INodeProperties[] = [
	{
		displayName: "Company ID",
		name: "companyId",
		type: "number",
		default: 0,
		description: "Numeric Glassdoor company ID (e.g. 9079), as returned by Company Search",
		routing: {
			send: {
				type: "query",
				property: "company_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["glassdoor"],
				operation: ["companyReviews"],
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
				resource: ["glassdoor"],
				operation: ["companyReviews"],
			},
		},
		options: [
			{
				displayName: "Get Sentiment",
				name: "getSentiment",
				type: "boolean",
				default: false,
				description: "Whether to add AI emotion analysis (dominant emotion, polarity, intensity) to each result. Adds $0.001 per request.",
				routing: {
					send: {
						type: "query",
						property: "get_sentiment",
					},
				},
			},
		],
	},
];
