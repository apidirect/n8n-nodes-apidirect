// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googleadsAdsFields: INodeProperties[] = [
	{
		displayName: "Advertiser ID",
		name: "advertiserId",
		type: "string",
		default: "",
		description: "Ads Transparency Center advertiser URL or advertiser ID (e.g. `AR16735076323512287233`). Provide one of: Advertiser ID, Domain.",
		routing: {
			send: {
				type: "query",
				property: "advertiser_id",
			},
		},
		displayOptions: {
			show: {
				resource: ["googleads"],
				operation: ["ads"],
			},
		},
	},
	{
		displayName: "Domain",
		name: "domain",
		type: "string",
		default: "",
		description: "Website domain the ads point to (e.g. `nike.com`). Provide one of: Advertiser ID, Domain.",
		routing: {
			send: {
				type: "query",
				property: "domain",
			},
		},
		displayOptions: {
			show: {
				resource: ["googleads"],
				operation: ["ads"],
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
				resource: ["googleads"],
				operation: ["ads"],
			},
		},
		options: [
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "",
				description: "Country the ads were shown in, as a 2-letter code (e.g. `US`)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "End Date",
				name: "endDate",
				type: "string",
				default: "",
				description: "End of the period the ads were shown in, as `YYYY-MM-DD`",
				routing: {
					send: {
						type: "query",
						property: "end_date",
					},
				},
			},
			{
				displayName: "Format",
				name: "format",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Image",
						value: "image",
					},
					{
						name: "Text",
						value: "text",
					},
					{
						name: "Video",
						value: "video",
					},
				],
				default: "",
				description: "Ad format: text, image, video",
				routing: {
					send: {
						type: "query",
						property: "format",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 100 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Platform",
				name: "platform",
				type: "options",
				options: [
					{
						name: "Default",
						value: "",
					},
					{
						name: "Maps",
						value: "maps",
					},
					{
						name: "Play",
						value: "play",
					},
					{
						name: "Search",
						value: "search",
					},
					{
						name: "Shopping",
						value: "shopping",
					},
					{
						name: "Youtube",
						value: "youtube",
					},
				],
				default: "",
				description: "Google platform the ads were shown on: search, youtube, shopping, maps, play",
				routing: {
					send: {
						type: "query",
						property: "platform",
					},
				},
			},
			{
				displayName: "Start Date",
				name: "startDate",
				type: "string",
				default: "",
				description: "Start of the period the ads were shown in, as `YYYY-MM-DD`",
				routing: {
					send: {
						type: "query",
						property: "start_date",
					},
				},
			},
		],
	},
];
