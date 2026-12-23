// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const quoraQuestionAnswersFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Question link (e.g. https://www.quora.com/What-is-it-like-to-work-at-SpaceX), slug or numeric question ID",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["quora"],
				operation: ["questionAnswers"],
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
				resource: ["quora"],
				operation: ["questionAnswers"],
			},
		},
		options: [
			{
				displayName: "Filter",
				name: "filter",
				type: "options",
				options: [
					{
						name: "All Related",
						value: "all_related",
					},
					{
						name: "Answers",
						value: "answers",
					},
				],
				default: "all_related",
				description: "Answers to include when sort_by is recommended; all_related adds answers to related and merged questions: all_related (default), answers",
				routing: {
					send: {
						type: "query",
						property: "filter",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 42 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Most Upvoted",
						value: "most_upvoted",
					},
					{
						name: "Newest",
						value: "newest",
					},
					{
						name: "Recommended",
						value: "recommended",
					},
				],
				default: "recommended",
				description: "Sort order: recommended (default), most_upvoted, newest",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
		],
	},
];
