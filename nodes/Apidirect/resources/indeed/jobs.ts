// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const indeedJobsFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Job title, skill or other keyword",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["indeed"],
				operation: ["jobs"],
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
				resource: ["indeed"],
				operation: ["jobs"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "Two-letter code of the Indeed country site, such as uk, de or ca (default: us)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Hybrid",
				name: "hybrid",
				type: "boolean",
				default: false,
				description: "Whether to return only hybrid jobs",
				routing: {
					send: {
						type: "query",
						property: "hybrid",
					},
				},
			},
			{
				displayName: "Job Type",
				name: "jobType",
				type: "options",
				options: [
					{
						name: "Contract",
						value: "contract",
					},
					{
						name: "Default",
						value: "",
					},
					{
						name: "Fulltime",
						value: "fulltime",
					},
					{
						name: "Internship",
						value: "internship",
					},
					{
						name: "Parttime",
						value: "parttime",
					},
					{
						name: "Permanent",
						value: "permanent",
					},
					{
						name: "Seasonal",
						value: "seasonal",
					},
					{
						name: "Temporary",
						value: "temporary",
					},
				],
				default: "",
				description: "Employment type: fulltime, parttime, contract, internship, temporary, permanent, seasonal",
				routing: {
					send: {
						type: "query",
						property: "job_type",
					},
				},
			},
			{
				displayName: "Level",
				name: "level",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Entry Level",
						value: "entry_level",
					},
					{
						name: "Mid Level",
						value: "mid_level",
					},
					{
						name: "Senior Level",
						value: "senior_level",
					},
				],
				default: "",
				description: "Seniority level: entry_level, mid_level, senior_level",
				routing: {
					send: {
						type: "query",
						property: "level",
					},
				},
			},
			{
				displayName: "Location",
				name: "location",
				type: "string",
				default: "",
				description: "Place to search in: a city, region or postal code",
				routing: {
					send: {
						type: "query",
						property: "location",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-40 (default: 1). Each page returns up to 25 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Posted Ago",
				name: "postedAgo",
				type: "options",
				options: [
					{
						name: "14d",
						value: "14d",
					},
					{
						name: "1d",
						value: "1d",
					},
					{
						name: "3d",
						value: "3d",
					},
					{
						name: "7d",
						value: "7d",
					},
					{
						name: "Default",
						value: "",
					},
				],
				default: "",
				description: "How recently the job was posted: 1d, 3d, 7d, 14d",
				routing: {
					send: {
						type: "query",
						property: "posted_ago",
					},
				},
			},
			{
				displayName: "Radius",
				name: "radius",
				type: "number",
				default: 0,
				description: "Distance from location, in miles",
				routing: {
					send: {
						type: "query",
						property: "radius",
					},
				},
			},
			{
				displayName: "Remote",
				name: "remote",
				type: "boolean",
				default: false,
				description: "Whether to return only remote jobs",
				routing: {
					send: {
						type: "query",
						property: "remote",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Newest",
						value: "newest",
					},
					{
						name: "Relevance",
						value: "relevance",
					},
				],
				default: "relevance",
				description: "Sort order: relevance (default), newest",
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
