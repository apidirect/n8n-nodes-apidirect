// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const facebookAdsFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["facebook"],
				operation: ["ads"],
			},
		},
		options: [
			{
				displayName: "Active Status",
				name: "activeStatus",
				type: "options",
				options: [
					{
						name: "Active",
						value: "active",
					},
					{
						name: "All",
						value: "all",
					},
					{
						name: "Inactive",
						value: "inactive",
					},
				],
				default: "active",
				description: "Whether the ads are still running: active (default), inactive, all",
				routing: {
					send: {
						type: "query",
						property: "active_status",
					},
				},
			},
			{
				displayName: "Ad Type",
				name: "adType",
				type: "options",
				options: [
					{
						name: "All",
						value: "all",
					},
					{
						name: "Employment Ads",
						value: "employment_ads",
					},
					{
						name: "Financial Products And Services Ads",
						value: "financial_products_and_services_ads",
					},
					{
						name: "Housing Ads",
						value: "housing_ads",
					},
					{
						name: "Political And Issue Ads",
						value: "political_and_issue_ads",
					},
				],
				default: "all",
				description: "Ad category: all (default), political_and_issue_ads, housing_ads, employment_ads, financial_products_and_services_ads",
				routing: {
					send: {
						type: "query",
						property: "ad_type",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "ALL",
				description: "Country where the ads were delivered, as a 2-letter code (e.g. US) or ALL (default: ALL)",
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
				description: "End of the delivery date range (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "end_date",
					},
				},
			},
			{
				displayName: "Languages",
				name: "languages",
				type: "string",
				default: "",
				description: "Languages of the ads, as comma-separated 2-letter codes (e.g. en,es)",
				routing: {
					send: {
						type: "query",
						property: "languages",
					},
				},
			},
			{
				displayName: "Media Type",
				name: "mediaType",
				type: "options",
				options: [
					{
						name: "All",
						value: "all",
					},
					{
						name: "Image",
						value: "image",
					},
					{
						name: "Image And Meme",
						value: "image_and_meme",
					},
					{
						name: "Meme",
						value: "meme",
					},
					{
						name: "None",
						value: "none",
					},
					{
						name: "Video",
						value: "video",
					},
				],
				default: "all",
				description: "Media in the ad: all (default), image, video, meme, image_and_meme, none",
				routing: {
					send: {
						type: "query",
						property: "media_type",
					},
				},
			},
			{
				displayName: "Page ID",
				name: "pageId",
				type: "string",
				default: "",
				description: "Advertiser's numeric page ID, to return only that advertiser's ads (from Advertiser Search or any ad's page_id)",
				routing: {
					send: {
						type: "query",
						property: "page_id",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). The first page returns up to 30 ads and each further page up to 10. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "Platforms",
				name: "platforms",
				type: "string",
				default: "",
				description: "Platforms the ads appear on, comma-separated: facebook, instagram, messenger, audience_network, threads, whatsapp",
				routing: {
					send: {
						type: "query",
						property: "platforms",
					},
				},
			},
			{
				displayName: "Query",
				name: "query",
				type: "string",
				default: "",
				description: "Words to find in the ad text",
				routing: {
					send: {
						type: "query",
						property: "query",
					},
				},
			},
			{
				displayName: "Search Type",
				name: "searchType",
				type: "options",
				options: [
					{
						name: "Keyword Exact Phrase",
						value: "keyword_exact_phrase",
					},
					{
						name: "Keyword Unordered",
						value: "keyword_unordered",
					},
				],
				default: "keyword_unordered",
				description: "How the query words are matched: keyword_unordered (default), keyword_exact_phrase",
				routing: {
					send: {
						type: "query",
						property: "search_type",
					},
				},
			},
			{
				displayName: "Sort By",
				name: "sortBy",
				type: "options",
				options: [
					{
						name: "Impressions Asc",
						value: "impressions_asc",
					},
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
				description: "Order of the results: relevance (default), newest, impressions_asc",
				routing: {
					send: {
						type: "query",
						property: "sort_by",
					},
				},
			},
			{
				displayName: "Start Date",
				name: "startDate",
				type: "string",
				default: "",
				description: "Start of the delivery date range (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "start_date",
					},
				},
			},
			{
				displayName: "Started From",
				name: "startedFrom",
				type: "string",
				default: "",
				description: "Earliest date the ads started running (YYYY-MM-DD). Use with sort_by newest.",
				routing: {
					send: {
						type: "query",
						property: "started_from",
					},
				},
			},
			{
				displayName: "Started To",
				name: "startedTo",
				type: "string",
				default: "",
				description: "Latest date the ads started running (YYYY-MM-DD). Use with sort_by newest.",
				routing: {
					send: {
						type: "query",
						property: "started_to",
					},
				},
			},
		],
	},
];
